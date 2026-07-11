# Worked Example: Java Preference, Python Best-Fit Alternative

This example illustrates the process; it is not a universal Java-versus-Python conclusion.

## Discovery answers

- User prefers Java.
- Product is an AI-assisted document-analysis API.
- Four-person team has strong Python and moderate Java experience.
- Production is required in twelve weeks.
- Traffic is moderate; model and integration latency dominate.
- PostgreSQL and AWS are organizational standards.
- Team wants managed infrastructure and minimal platform operations.
- No hard requirement forces Java or Python.

## Preferred track

```text
Java + Spring Boot + PostgreSQL + AWS managed deployment
```

| Component | Score |
|---|---:|
| Dimension fit | 82 |
| Team fit | 55 |
| Delivery fit | 65 |
| Stack compatibility | 88 |
| Evidence confidence | 90 |
| **Weighted total** | **77.3** |

The Java track is viable because it is mature, maintainable, secure, and compatible with PostgreSQL and AWS. It trails because the team has less Java experience and the AI integrations are more Python-oriented.

## Best-fit alternative

```text
Python + FastAPI + PostgreSQL + AWS managed deployment
```

| Component | Score |
|---|---:|
| Dimension fit | 88 |
| Team fit | 90 |
| Delivery fit | 92 |
| Stack compatibility | 90 |
| Evidence confidence | 90 |
| **Weighted total** | **89.0** |

The Python track leads because it fits the AI workload, existing team skills, and twelve-week delivery target. Its risks include lower CPU-bound runtime performance and the need for disciplined dependency and packaging practices.

## EIP response

EIP recommends the Python track for these answers while presenting Java as a viable preferred track. The user makes the final choice.

The most valuable follow-up question is:

> Must model execution run inside the main application, or can it run behind a separate Python service?

That answer could produce a hybrid: Java/Spring Boot for core business services and Python/FastAPI for model inference.
