# Predictive Disease & Outbreak Radar — Design Document

Last updated: 2025-11-26

## Overview

Goal: build a Predictive Disease & Outbreak Radar (PDOR) that predicts and monitors outbreaks / elevated risk for:

- Malaria outbreaks
- Cholera risk
- Flu spikes
- Climate-related diseases (e.g., heat stroke triggers, vector-borne disease risk from changing rainfall/temperature)

Inputs:
- Weather (temperature, rainfall, humidity, wind, seasonality)
- Location (geo, population density, administrative regions)
- Search patterns (Google Trends, localized search signals)
- Hospital reports (EHR, syndromic surveillance, HL7/FHIR feeds)

Outputs:
- Risk scores and short-term forecasts (per location / geo-tiling)
- Alerts for public-health teams and clinicians
- Visual heatmaps and trend dashboards
- API endpoints for integration with consumer apps and health systems

Use cases:
- Early warning to public health units for targeted interventions (IRS, bed nets)
- Capacity planning for hospitals (staffing / supplies)
- Public notifications & localized guidance

---

## High-level architecture

1) Ingest layer (streaming + batch)
   - Stream sources: hospital report streams (FHIR/HL7), near-real-time weather feeds, search patterns API (Google Trends RSS), social media / signal aggregators
   - Batch sources: historical weather & outbreak datasets, sentinel environmental datasets, census/demographic data
   - Tools: Kafka / AWS Kinesis / Azure Event Hubs for streaming; scheduled pulls via Airflow or cloud-native schedulers for batch ingestion.

2) Landing zone / Raw storage
   - Data lake (S3 / ADLS / GCS) with organized raw buckets: /raw/weather, /raw/hospitals, /raw/search, /raw/social
   - Immutable retention and event versioning; partitioned by date and geo-hash

3) Preprocessing & ETL
   - Standardize schemas: FHIR normalization for clinical data, geocode location fields, clean missing values, timezone normalization
   - Implement geo-tiling using H3 (hex capability) at multiple resolutions (city -> district -> county)
   - Enrich with static data: population, landcover, health facility locations
   - Tools: Apache Spark (or Databricks), Airflow orchestration, Delta Lake / Iceberg for transactional tables

4) Feature store + offline store
   - Feature store (Feast or in-house) that serves both batch features for training and online features for model serving
   - Stores: features per (geo_tile, date) such as precipitation_7d_mean, humidity_14d_std, search_query_zscore, hospital_admission_rate

5) Model training & experimentation
   - Model types: time-series forecasting (Transformer/Temporal CNN), spatio-temporal models (Graph Neural Networks, Spatio-Temporal LSTM), and ensemble tree methods (XGBoost/LightGBM) for tabular risk scoring
   - AutoML / MLflow + Git-based experiment tracking for reproducibility
   - Cross-validation strategies: time-series forward-chaining; spatial cross-validation (leave-region-out) to test generalization

6) Model registry & deployment
   - CI/CD for ML: build, test (backtest & fairness tests), and deploy models
   - Real-time / near-real-time serving via model servers (Seldon/KFServing/Triton) behind an inference API
   - Batch prediction jobs for bulk daily forecasts

7) Alerting & dashboarding
   - Alert engine: programmable thresholds, composite risk detection rules, and anomaly detection on residuals
   - Dashboards: Grafana / Superset / custom web UI — heatmaps, time-series, top-k regions at risk

8) API gateway & application layer
   - REST/GraphQL endpoints for: risk-by-location, forecast history, alert subscription, raw event ingestion for partners
   - Authentication: OAuth2 / OpenID Connect for partner systems; token-based for app integration

9) Monitoring, privacy & observability
   - Logging, model drift detection, data quality checks, and retraining triggers
   - Audit trail for all model decisions and feeds (for public health reviewers)

---

## Geo & temporal modeling approach

- Partition space using H3 hex IDs at two scales: fine-grained (city neighborhoods) and coarse (districts/county) for different use cases.
- Predict horizon: short-term (1–14 days), medium (15–90 days), and seasonal risk (3–12 months).
- Models produce probabilistic outputs (e.g., probability of exceedance of a threshold) and calibrated risk scores for interpretability.

---

## Example data model (per-event & derived features)

- Primary keys: (geo_h3_id, date)
 - Raw tables: weather_raw, hospital_reports_raw, search_trends_raw
 - Feature table columns:
   - precipitation_7d_mean, precipitation_30d_sum
   - temperature_7d_mean, temperature_anomaly
   - relative_humidity_7d_mean
   - NDVI_30d_avg (vegetative index if relevant)
   - search_queries_zscore_top10
   - hospital_admissions_ILI_rate, hospitalization_count
   - previous_cases_1d, previous_cases_7d
   - seasonality_flags, holidays

---

## Prediction outputs & confidence

- For each geo & horizon: predicted_incidence, detection_confidence, explanation vector (SHAP features or attention weights) and recommended action (e.g., "investigate clusters", "push testing kits").

---

## Alerting & action rules

- Multi-tier alerting:
 1. Watch: small increase vs baseline, monitor for 3–7 days
 2. Investigate: statistically significant rise (p < 0.05) and growing trend for 3 days
 3. Action: predicted probability > threshold (configurable, e.g., 0.8) for next 7 days AND at-risk hospital utilization > 70%

---

## Tech stack suggestions (quick)

- Streaming: Kafka / Kinesis / Event Hubs
- Orchestration: Airflow / Prefect
- Batch compute: Spark / Databricks
- Feature store: Feast / Tecton
- Model lifecycle: MLflow or Vertex AI / SageMaker for managed ops
- Serving: Seldon Core / Triton / Lambda (for small inference) or cloud serverless
- Storage: Delta Lake on S3 / ADLS, TimescaleDB for timeseries, PostgreSQL for metadata
- Auth & secrets: Vault, Key Vault
- Monitoring: Prometheus + Grafana, Evidently AI, Sentry for errors

---

## Next steps & POC suggestions

1. Build an MVP pipeline for a single disease (e.g., flu spikes), using: historical hospital ILI data + Google Trends + weather to predict 14-day spikes.
2. Evaluate using backtesting, spatial cross-validation and ready datasets (CDC ILINet / WHO / local health ministry data).
3. Add explainability and simple alerting rules for public health sign-off.

---

## Where to integrate with DNHEALTH

- Backend: add an API to fetch risk-by-location (per-geo tile). Use a microservice `pdor-service` owned outside the main UI repo.
- UI: add map overlays (heatmap), a dashboard page, alert subscription UI, and a timeline widget. Put endpoints in `src/pages/OutbreakRadar.tsx` and reusable components in `src/components/outbreak/`.

---

## Notable risks and mitigations

- Data quality & timeliness (missing/late hospital data): use nowcasting & imputation, create data quality scoring and degrade predictions gracefully.
- Privacy of search and hospital data: preserve privacy with aggregation, differential privacy and strict access controls.
- Model drift and concept drift: continuous monitoring, scheduled retraining with automatic retrain triggers based on drift thresholds.

---

## Appendix: sample public data sources

- Weather APIs: NOAA, OpenWeatherMap, ECMWF
- Search: Google Trends, Bing (if partnership), public search interest feeds
- Syndromic & hospital: CDC ILINet (US), WHO data, local health ministries, sentinel surveillance networks
- Additional: satellite / remote sensing (NASA MODIS / Sentinel), mobility data by region

---

## Data ingestion, ETL and Feature Engineering (detailed)

This section provides a practical, developer-focused plan for turning the raw signals (weather, search, hospital streams, location) into stable features for model training and online inference.

1) Data sources and ingestion patterns
    - Weather:
       - Sources: NOAA APIs, OpenWeatherMap, Meteomatics, ECMWF data.
       - Ingestion: hourly or 3-hour pull; store raw fields (temp, precip, wind, RH) per station or grid cell.
       - Needs: geo-mapping -> nearest station or interpolated grid values.

    - Location & mobility:
       - Sources: aggregated mobile location (SafeGraph / Meta Data for Good / Google Mobility), census, administrative boundaries (shapefiles).
       - Ingestion: daily summaries; store: population, density, mobility indices.

    - Search patterns:
       - Sources: Google Trends (regionally aggregated), Bing query signal APIs, partner search telemetry (anonymized) where possible.
       - Ingestion: daily aggregations aggregated to geo tile (H3), store top queries, z-score vs baseline.

    - Hospital & clinical reports:
       - Sources: real-time syndromic surveillance (HL7, FHIR), daily facility reports, lab confirmed case feeds.
       - Ingestion: streaming (SMTP/HL7) or daily batch depending on integration maturity.
       - Important: maintain data contracts, validate required fields (date, facility_id, diagnosis codes).

2) ETL pipeline & data quality checks
    - Orchestration: Airflow/Prefect schedule for batch; Kafka Connect / Debezium for CDC feeds.
    - Schema registry: maintain Avro/Protobuf/JSON Schema for all event types.
    - Validation rules:
       - Enforce geo fields and timestamp normalization.
       - Check for duplicates, out-of-range values, and sudden drops (pipeline breaks) using Great Expectations or Deequ.
    - Imputation & nowcasting:
       - Where live hospital feeds are delayed, implement nowcasting with short-horizon models to estimate current incidence.
       - Use bayesian time-series smoothing (e.g., Prophet, state space models) to fill gaps and provide uncertainty.

3) Label generation for model training
    - Define target variables per disease and horizon (e.g., 7-day increase > baseline or case_count per 100k).
    - Baseline will be computed as a rolling-window expectation (historical median or seasonal model) to reduce seasonal bias.

4) Feature engineering (examples)
    - Weather features:
       - precipitation_1d/3d/7d_sum, precipitation_lag1, temp_avg_7d, temp_anomaly
    - Search features:
       - query_volume_zscore, top_query_ratio, query_trend_slope (last 7 days), query_anomaly_flag
    - Clinical features:
       - hospitalization_rate, positive_lab_pct, last_week_case_growth
    - Mobility & demography:
       - mobility_delta_7d, population_density, access_to_healthcare_index
    - Temporal features:
       - day_of_week, week_of_year, is_holiday, moving averages, seasonality decompositions

5) Feature store strategy
    - Offline store (for training): Parquet/Delta tables partitioned by date and geo_tile; conveniently joined for training workflows.
    - Online store (for serving): low-latency store (Redis, DynamoDB, CockroachDB) for recent features required for real-time scoring.
    - Feature TTL policy: define lifetime for streaming features (e.g., search z-scores keep 30 days), and aggregated historical features.

6) Data privacy & minimalization at ingestion
    - Avoid user-level PII; ingest only aggregated, hashed or k-anonymized location data.
    - Aggregate to >k users per tile before storing search or mobility signals; use differential privacy for added protection in public outputs.

7) Example small-scale ETL flow (MVP)
    - Weather: collect openweather hourly into /raw/weather -> aggregate to daily per h3 -> compute 7-day rolling statistics -> write to /features/weather_features.parquet.
    - Search: collect Google Trends daily for keywords -> map to h3 tiles -> compute zscore vs rolling 90-day baseline -> store online cache for serving.
    - Hospitals: ingest nightly facility counts -> clean and normalize code sets -> compute incidence per 100k and write label table.

8) Data contracts & onboarding
    - For external hospital partners define strict JSON/FHIR contract + sample payloads and error semantics.
    - For each data feed keep schema docs, owners, SLAs, and contact points.

---

## Next step
My next step is to design the ML models and evaluation strategy (specific models per disease, features to emphasize, baselines, and interpretability).

---

## ML models, evaluation & explainability

This section recommends concrete model families, target definitions, evaluation metrics, baselines and explainability approaches for each disease type.

1) Targets & label engineering
   - Malaria: target = lab-confirmed cases per 1000 people or outbreak_flag when weekly cases exceed historical u-percentile. HORIZONS: 1, 7, 14, 30 days.
   - Cholera: target = case incidence per 10k and early outbreak indicator (rapid rise compared to historical baseline). Focus on rainfall/water contamination predictors.
   - Flu (ILI): target = percent positive / ILI rate (standardized by age group) and spike detection for next 1–4 weeks.
   - Climate-related diseases: target = incidence for specific vector-borne or heat-related conditions; hazard windows tied to weather extremes.

2) Model families (MVP -> production)
   - Baselines: seasonal naive (historical average), autoregressive (ARIMA/Prophet), and a simple XGBoost on aggregated features.
   - For near-term forecasting (1–14 days): Temporal models (Temporal Fusion Transformer, LSTM with attention), Gradient boosted trees for tabular features with lags.
   - For spatial propagation & hotspot detection: Graph Neural Networks (GNN) or convolutional spatio-temporal networks using adjacency by distance or mobility graphs.
   - For rare-event/outbreak detection: anomaly detectors (IsolationForest, Bayesian changepoint detection, EARS-style control charts) + probabilistic models (hierarchical Poisson/Gamma models).
   - Hybrid ensemble: combine physical/environmental model (rule-based) with ML model outputs via stacking to improve robustness and interpretability.

3) Feature importance & interpretability
   - Use SHAP for tree ensembles and integrated gradients or attention visualization for deep models.
   - Provide automatic explanation vectors per prediction (top 5 features contributing to risk score) and an aggregated feature dashboard.

4) Evaluation metrics & validation
   - Forecasting metrics: RMSE/MAE for counts; MASE (mean absolute scaled error) for comparing across regions; CRPS (continuous ranked probability score) for probabilistic forecasts.
   - Detection metrics: Precision, Recall, F1 for outbreak flags; Precision@k for top k risk regions; Alert lead-time (days earlier than ground truth detection).
   - Calibration: reliability diagrams and Brier score for probabilistic outputs.
   - Operational metrics: false alarm rate, positive predictive value at operational thresholds, time-to-detection.

5) Cross-validation & robustness checks
   - Time-based validation: rolling forward validation windows (walk-forward/backtesting).
   - Spatial validation: leave-region-out and region-holdout to test geographic generalization.
   - Sensitivity tests: subsample historical data, inject synthetic outbreaks to test power and false positives.

6) Model lifecycle & CI/CD
   - Version datasets and features with checksums or Data Version Control (DVC) and register experiments in MLflow.
   - CI steps: unit tests for features, backtests on heldout windows, fairness checks, and integration tests that score historical data and measure metrics against baseline thresholds.
   - Retrain triggers: scheduled retrain (weekly/monthly) and automatic retrain when drift or metric degradation passes threshold.

7) Explainability & public reporting
   - For public dashboards provide aggregated, anonymized explanations (e.g., "Increased rainfall and local search queries drove the risk increase").
   - For health officials provide full explainability + raw feature panels and confidence intervals for each prediction.

---

## Next step
I will design API endpoints, UI integration patterns, and a small front-end prototype layout so DNHEALTH can surface the PDOR results to users and health workers.

---

## API contract & integration

Design principles:
- Keep a RESTful (or GraphQL) API with explicit, simple endpoints for queries and subscriptions.
- Provide aggregated results by geo tile and administrative boundaries — never return PII or user-level data.
- Support both near-real-time queries (online features) and bulk forecasts (batch endpoints) for analytics.

Example endpoints (REST)

GET /api/pdor/health/v1/forecasts?geo=h3:89283082923&horizon=7
 - Response: { geo, horizon_days, predicted_incidence, confidence, explanation: [{feature, weight}], timestamp }

GET /api/pdor/health/v1/heatmap?bbox=<minlng,minlat,maxlng,maxlat>&date=YYYY-MM-DD&horizon=7
 - Response: tile array with risk score and metadata for rendering heatmap overlays

POST /api/pdor/health/v1/subscribe
 - Body: { email, phone, geo, disease_type, threshold, delivery_channels }
 - Response: subscription_id

GET /api/pdor/health/v1/alerts?geo=h3:89283082923
 - Response: list of active & historical alerts

POST /api/pdor/health/v1/ingest/hospital
 - For partner hospitals: allows secure push of FHIR/JSON payload, authenticated, validated into stream (private API, strict schema & contracts)

Auth & rate limiting
- OAuth2 for partner systems; Personal access token for apps and service accounts for other microservices.
- Rate limit public endpoints to protect privacy and the model.

Data formats & sample response
 - Always return aggregated fields and include unit of measurement. Include request_id and model_version in response.

Example response (forecast):
{
   "geo": "h3:89283082923",
   "horizon_days": 7,
   "predicted_incidence_per_10k": 5.3,
   "confidence": 0.78,
   "explanation": [{"feature":"precipitation_7d","weight":0.29},{"feature":"search_query_zscore","weight":0.22}],
   "model_version": "v1.3.0",
   "timestamp": "2025-11-26T07:00:00Z"
}

---

## UI integration & prototype UX

Primary UX flows:
- Heatmap/overview: world / country / region heatmap with play/pause timeline, filters by disease and horizon.
- Local dashboard: detailed time series for a selected tile or facility with top influence features and confidence.
- Alerts & subscriptions: health workers can subscribe to geo-based alerts and manage thresholds.
- Investigations & annotation: allow clinicians / public health to attach notes and mark alerts as investigated.

Design constraints and accessibility:
- Colorblind-friendly palettes, clear legends, map overlays and progressive disclosure of uncertainty.
- Exportable reports (CSV / PDF) to share with public-health officials.

Prototype components for DNHEALTH (quick list):
- OutbreakRadar page: `src/pages/OutbreakRadar.tsx`
- Map component: `src/components/outbreak/RadarMap.tsx` — handles tile overlays and clicks.
- Risk card: `src/components/outbreak/RiskCard.tsx` — displays score, top features, confidence and actions.
- Alerts panel: `src/components/outbreak/AlertsPanel.tsx` — subscribe/unsubscribe from region alerts.

Sample integration notes (DNHEALTH architecture):
- Keep the PDOR engine as a separate microservice; the web frontend calls PDOR APIs.
- Add `OutbreakRadar` route to router with role-based visibility (public/health-worker tiers).
- Add caching at the API gateway for frequently used tiles and precompute/refresh heavy heatmaps during low traffic.

---

## Privacy, security, compliance & deployment plan

Privacy & compliance
- Data minimization: only collect aggregated signals (per geo tile and time window); avoid storing identifiable health data in PDOR datastore used for public outputs.
- De-identification & aggregation: require a minimum k-anonymity for mobility/search signals before they are used; aggregate to coarser tiles where necessary.
- Differential privacy: for public-facing summaries, add calibrated DP noise when releasing counts or rates at small population levels.
- Contracts & consent: legal agreements for hospital data ingestion (data use agreements), ensure informed consent where required and adherence to local laws.
- Regulations: follow HIPAA requirements for PHI (US), GDPR for EU citizens (data subject rights), and local public-health regulations in the target countries.

Security controls
- Authentication/authorization: OAuth2 / OIDC for partner ingestion and admin portal, role-based access control for internal users.
- Data encryption: TLS for all transfers, at-rest encryption for storage (SSE-KMS for S3/ADLS), customer-managed keys where required.
- Secrets management: HashiCorp Vault / AWS Secrets Manager / Azure Key Vault for runtime secrets.
- Network controls: VPC, private endpoints for hospital feeds and feature store; restrict public access to monitoring endpoints.
- Audit & logging: immutable logs for data access, model inference, and alert actions; integrate with SIEM for suspicious activity detection.

Model governance & safety
- Model registry & approval process: require staging and manual sign-off by public-health SME before any model reaches production.
- Explainability review: every release must include interpretability artifacts and a short human-readable summary of what drives predictions.
- Bias & fairness tests: run automated checks for geographic, demographic bias (e.g., detection performance across regions and populations), and produce mitigations where needed.
- Red-teaming & stress tests: simulate edge cases and synthetic outbreaks to test false-positive/negative rates and operational impact.

Deployment & infrastructure
- Environment separation: dev -> staging -> production with data sandboxes per environment.
- Recommended infra: containerized services on Kubernetes (EKS/AKS/GKE) with autoscaling for model servers; managed streaming (Kafka / MSK / Event Hubs); managed data lake for storage.
- Memory & performance: use horizontal autoscaling for inference pods; consider model batching for cost-efficiency.
- CI/CD: GitOps + pipelines for infra and code (Terraform / Bicep + Flux/ArgoCD) and ML pipelines using MLflow + CI jobs to run backtests on PRs.

Observability, ops & incident response
- Monitoring: track input data flow rates, data quality metrics, model performance (backtest metrics daily), alert volumes, latency, and errors.
- Drifts & retraining: set up drift detectors on feature distributions and model performance; automated retrain workflow with human review gates.
- SLOs & SLAs: define SLAs for data ingestion timeliness, model latency (e.g., 200ms for single inference), and mean time to detection for critical alerts.
- Incident playbooks: define actions for false alarms, data ingestion failures, model rollback, and communication to public-health stakeholders.

Operational rollout & stakeholder engagement
- Phase 0 (proof-of-concept): single-country or region MVP for one disease (flu) using public datasets and a minimal UI for health teams.
- Phase 1 (pilot deployment): integrate hospital feeds, secure ingestion, and invite public-health partners for real-world validation in 2–3 localities.
- Phase 2 (production rollout): parallel run with local public-health workflows, integrate alerts into SOPs, and measure outcomes (detection lead-time, prevented cases).
- Stakeholder governance: establish a health advisory board, model-signoff requirements, and public transparency (open methodology docs and reproducible backtests).

Costs & scaling tips
- Choose managed cloud services where possible to shorten build time and for operations — e.g., managed Kafka, managed Spark (Databricks/EMR/HDInsight), and managed DBs.
- Use hybrid compute: serverless for low-latency endpoints, and batch clusters for heavy daily scoring.

---

## Project roadmap (quick)

0. Discovery (1–2 months): identify partner data sources, assemble requirement checklist, narrow first disease (flu) and region.
1. MVP (3 months): ingest 3 sources, produce 14-day forecasts with dashboard and subscription alerts.
2. Pilot (6 months): integrate hospital EHR, add 2 more diseases, do operational evaluation with partners.
3. Production (ongoing): scale coverage, continuous monitoring, evolve with governance and regulatory reviews.

