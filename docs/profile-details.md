<div align="center">

![Rahim Hashemi — Java Backend Engineer, FinTech and Digital Banking](../assets/banner.svg)

[![LinkedIn](../assets/linkedin.svg)](https://www.linkedin.com/in/rahim-hashemi-shahraki/) [![Engineering portfolio](../assets/portfolio.svg)](https://rahimhashemi.github.io/) [![Download English CV](../assets/cv.svg)](https://rahimhashemi.github.io/rahim-hashemi-cv.pdf)

[پورتفولیو فارسی](https://rahimhashemi.github.io/fa/) · [Technical resume](https://rahimhashemi.github.io/resume/) · [رزومه فارسی (PDF)](https://rahimhashemi.github.io/rahim-hashemi-cv-fa.pdf)

</div>

## About me

Java backend engineer focused on digital banking, financial services and reliable distributed workflows. I design secure APIs, reactive integrations and data-consistent services using Spring Boot, WebFlux, Reactor, relational databases and Redis.

**Start here:** [Technical resume](https://rahimhashemi.github.io/resume/) · [Security case study](https://rahimhashemi.github.io/projects/secure-auth-service/) · [Market-data case study](https://rahimhashemi.github.io/projects/coinscope/) · [LinkedIn](https://www.linkedin.com/in/rahim-hashemi-shahraki/)

## Engineering evidence at a glance

[Detailed engineering evidence matrix](engineering-evidence.md) — source, tests, reports and explicit limitations.

| Capability | Evidence to review |
| --- | --- |
| Authentication and session security | [Secure Auth source](https://github.com/rahimhashemi/secure-auth-service) · [Token rotation article](https://rahimhashemi.github.io/blog/refresh-token-rotation/) |
| Market-data reliability and freshness | [CoinScope case study](https://rahimhashemi.github.io/projects/coinscope/) · [Freshness article](https://rahimhashemi.github.io/blog/market-data-freshness/) |
| Statistical validation and simulation | [Champions Path source](https://github.com/rahimhashemi/champions-path) · [Case study](https://rahimhashemi.github.io/projects/champions-path/) |

Public source repositories support direct code review; private product case studies provide design context, not independent verification.

## Engineering focus

- **Financial workflows:** payment integrations, secure API design, data validation and explicit failure handling.
- **Security and architecture:** authentication, session lifecycle, distributed workflows and reactive services.
- **Operational reliability:** data consistency, fault tolerance, observability, automated testing and continuous delivery.

## Selected public projects

| Project | Engineering evidence |
| --- | --- |
| [Secure Auth Service](https://github.com/rahimhashemi/secure-auth-service) · [Case study](https://rahimhashemi.github.io/projects/secure-auth-service/) | Refresh token rotation, revocable sessions, challenge-based TOTP MFA, Redis rate limiting and integration tests. A security-focused portfolio implementation, not a production identity provider. |
| [Champions Path](https://github.com/rahimhashemi/champions-path) · [Case study](https://rahimhashemi.github.io/projects/champions-path/) | Calibrated match probabilities and Monte Carlo simulation. The documented match-level backtest reports 3.2% lower log loss versus raw Elo on 144 validation matches; tournament-level accuracy remains unverified. |
| [Crypto Intelligence Engine](https://github.com/rahimhashemi/open-source-crypto-intelligence-engine) · [Case study](https://rahimhashemi.github.io/projects/crypto-intelligence-engine/) | Early-stage Java 21 market-data backend with validated manual candle ingestion, idempotent PostgreSQL persistence and a multi-module architecture. |

## Independent product engineering

| Project | Focus | Status |
| --- | --- | --- |
| [CoinScope](https://rahimhashemi.github.io/projects/coinscope/) | Normalized exchange observations, depth-aware estimates and freshness-aware cached market views. | Beta · [Public beta site](https://coinscope.arzmind.ir) |
| [DealHunter](https://rahimhashemi.github.io/projects/dealhunter/) | Persian product matching, price history and explainable deal screening. | Prototype |
| [FreelanceHunter](https://rahimhashemi.github.io/projects/freelancehunter/) | Skill-based opportunity ranking, versioned personal tracking and atomic history updates. | Personal tool |

These independent products have private source code. Their public case studies describe engineering decisions and limitations, not employer deliverables or verified production guarantees.

### Product interface previews

| CoinScope — market overview | FreelanceHunter — opportunity radar |
| --- | --- |
| [![CoinScope market indices and reference prices](https://rahimhashemi.github.io/project-media/coinscope/market-overview.webp)](https://rahimhashemi.github.io/projects/coinscope/) | [![FreelanceHunter rule-based project scoring and evidence coverage](https://rahimhashemi.github.io/project-media/freelancehunter/opportunity-radar.webp)](https://rahimhashemi.github.io/projects/freelancehunter/) |
| [More screenshots](https://rahimhashemi.github.io/projects/coinscope/) · [Public beta](https://coinscope.arzmind.ir) | [More screenshots and architecture](https://rahimhashemi.github.io/projects/freelancehunter/) |

Actual interfaces at capture time, not live data. DealHunter remains a [documented prototype](https://rahimhashemi.github.io/projects/dealhunter/) without a published screenshot.

## Technical writing

[English blog](https://rahimhashemi.github.io/blog/) · [وبلاگ فارسی](https://rahimhashemi.github.io/fa/blog/)

| Article | Focus | فارسی |
| --- | --- | --- |
| [Refresh token rotation](https://rahimhashemi.github.io/blog/refresh-token-rotation/) | Session lifecycle, token reuse and security trade-offs. | [نسخه فارسی](https://rahimhashemi.github.io/fa/blog/refresh-token-rotation/) |
| [Market-data freshness](https://rahimhashemi.github.io/blog/market-data-freshness/) | Freshness-aware market views and reliability trade-offs. | [نسخه فارسی](https://rahimhashemi.github.io/fa/blog/market-data-freshness/) |

## Technology stack

![Technology stack: Java, Spring Boot, WebFlux, Reactor, Spring Security, PostgreSQL, IBM Db2, Redis, Kafka, Docker, Linux, Maven, GitHub Actions, GitLab CI, Splunk and Python](../assets/tech-stack.svg)

| Area | Technologies |
| --- | --- |
| Backend & integration | Java, Spring Boot, Spring WebFlux, Reactor, REST APIs |
| Security & consistency | Spring Security, authentication, sessions, PostgreSQL, IBM Db2, Redis, Kafka |
| Reliability & delivery | Docker, Linux, Maven, GitHub Actions, GitLab CI, Splunk |
| Data & modeling | Python, statistical modeling, Monte Carlo simulation |

## Project quality

[Public project CI dashboard](project-quality.md) — weekly snapshot of selected public master workflows, with direct run links and explicit unknown states.

## GitHub activity

[![Public repository snapshot: repository count, primary languages and latest push](../assets/github-stats.svg)](../data/public-stats.json)

[View native contribution activity](https://github.com/rahimhashemi#contribution-activity) · [Browse public repositories](https://github.com/rahimhashemi?tab=repositories) · [Snapshot methodology](profile.md)

The snapshot counts owned public non-fork, non-archived repositories, excluding this profile. Primary languages are counted by repository, not code volume or proficiency. Updated weekly when the aggregate changes; the native GitHub graph is the source for contribution activity.

## Engineering principles

Keep designs simple, document trade-offs, test critical workflows, and build for reliability and maintainability.

For project-specific feedback, use the relevant public repository; for professional contact, use the LinkedIn link above.
