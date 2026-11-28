---
title: "QuantaFlow"
tagline: "A vectorized, zero-copy analytical query execution library built on Apache Arrow."
version: "v0.9.2"
language: "Rust / Python"
license: "Apache-2.0"
repo_url: "https://github.com/quantainstitute/quantaflow"
docs_url: "#"
install_cmd: "pip install quantaflow-engine"
---

## Overview

**QuantaFlow** is an embeddable, multi-threaded query execution engine designed for low-latency analytics over Parquet, Arrow IPC, and streaming memory buffers.

### Core Features

* **Push-Based Morsel Execution:** Dynamically balances CPU core utilization across skewed joins and aggregations.
* **Late Materialization:** Evaluates predicates directly on dictionary-encoded and run-length-encoded columns before decompression.
* **Seamless Python Bindings:** Zero-copy interoperability with NumPy, Polars, PyTorch, and Pandas via the Arrow C Data Interface.

### Example Usage

```python
import quantaflow as qf

ctx = qf.ExecutionContext(threads=8)
df = ctx.read_parquet("s3://telemetry-archive/2026/*.parquet")

result = (
    df.filter("latency_ms > 50.0")
      .group_by("region")
      .agg({"latency_ms": ["p95", "mean"], "request_id": "count"})
      .collect()
)
```
