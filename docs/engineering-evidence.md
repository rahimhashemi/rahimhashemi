# Engineering evidence

A review index for technical interviewers. Repository documentation and source/test paths were checked on 11 December 2026. Links follow the default master branches and may evolve. This is a navigation aid, not an independent code audit or a fresh test run.

| Capability | Implementation or design | Test or report | Boundary |
| --- | --- | --- | --- |
| Session security | [RefreshTokenService.java](https://github.com/rahimhashemi/secure-auth-service/blob/master/src/main/java/com/simpath/app/token/refresh/service/RefreshTokenService.java) | [AuthIntegrationTest.java](https://github.com/rahimhashemi/secure-auth-service/blob/master/src/test/java/com/simpath/app/AuthIntegrationTest.java) | Portfolio implementation; not a security certification. |
| MFA and abuse controls | [totp-mfa.md](https://github.com/rahimhashemi/secure-auth-service/blob/master/docs/totp-mfa.md) | [MfaIntegrationTest.java](https://github.com/rahimhashemi/secure-auth-service/blob/master/src/test/java/com/simpath/app/MfaIntegrationTest.java) · [RateLimitRedisTest.java](https://github.com/rahimhashemi/secure-auth-service/blob/master/src/test/java/com/simpath/app/security/RateLimitRedisTest.java) | Deployment-specific hardening remains necessary. |
| Data consistency and ingestion | [CandleService.java](https://github.com/rahimhashemi/open-source-crypto-intelligence-engine/blob/master/api/src/main/java/com/rahim/candle/CandleService.java) · [CandleStore.java](https://github.com/rahimhashemi/open-source-crypto-intelligence-engine/blob/master/api/src/main/java/com/rahim/candle/CandleStore.java) | [CandleFlowTest.java](https://github.com/rahimhashemi/open-source-crypto-intelligence-engine/blob/master/api/src/test/java/com/rahim/candle/CandleFlowTest.java) | Manual ingestion; no automated scheduling or trading. |
| Domain validation and integration | [Candle.java](https://github.com/rahimhashemi/open-source-crypto-intelligence-engine/blob/master/core/src/main/java/com/rahim/core/candle/Candle.java) · [CoinExCandleSource.java](https://github.com/rahimhashemi/open-source-crypto-intelligence-engine/blob/master/ingest/src/main/java/com/rahim/ingest/coinex/CoinExCandleSource.java) | [CandleTest.java](https://github.com/rahimhashemi/open-source-crypto-intelligence-engine/blob/master/core/src/test/java/com/rahim/core/candle/CandleTest.java) · [CoinExCandleSourceTest.java](https://github.com/rahimhashemi/open-source-crypto-intelligence-engine/blob/master/ingest/src/test/java/com/rahim/ingest/coinex/CoinExCandleSourceTest.java) | Tests do not establish live exchange availability. |
| Statistical validation | [backtest.py](https://github.com/rahimhashemi/champions-path/blob/master/src/champions_path/backtest.py) | [test_backtest.py](https://github.com/rahimhashemi/champions-path/blob/master/tests/test_backtest.py) · [backtest.md](https://github.com/rahimhashemi/champions-path/blob/master/reports/backtest.md) | Match-level validation only; tournament calibration remains unverified. |
| Simulation | [simulation.py](https://github.com/rahimhashemi/champions-path/blob/master/src/champions_path/simulation.py) | [test_simulation.py](https://github.com/rahimhashemi/champions-path/blob/master/tests/test_simulation.py) | Model estimates, not certainties. |
| Continuous integration | [maven.yml](https://github.com/rahimhashemi/secure-auth-service/blob/master/.github/workflows/maven.yml) · [maven.yml](https://github.com/rahimhashemi/open-source-crypto-intelligence-engine/blob/master/.github/workflows/maven.yml) · [ci.yml](https://github.com/rahimhashemi/champions-path/blob/master/.github/workflows/ci.yml) | [Historical auth build run](https://github.com/rahimhashemi/secure-auth-service/actions/runs/47697486348) | Historical Java build jobs passed; dependency submission failed. Workflow definitions are not proof of current passing CI. |

## Private product design evidence

- [CoinScope](https://rahimhashemi.github.io/projects/coinscope/): market-data freshness and exchange normalization.
- [DealHunter](https://rahimhashemi.github.io/projects/dealhunter/): product matching and explainable screening.
- [FreelanceHunter](https://rahimhashemi.github.io/projects/freelancehunter/): opportunity ranking and personal tracking.

These are owner-authored case studies, not public source or independently verified production results. Professional banking experience is separate from these independent projects.

## Maintenance

Recheck paths and claims when linked projects change. Distinguish source presence, documented test scope and actual CI results. Never infer proficiency or production guarantees from repository counts or badges.
