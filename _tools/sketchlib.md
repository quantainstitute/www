---
title: "SketchLib"
tagline: "High-precision streaming cardinality, quantile, and heavy-hitter sketches with SIMD acceleration."
version: "v2.1.0"
language: "C++20 / Rust"
license: "Apache-2.0"
repo_url: "https://github.com/quantainstitute/sketchlib"
docs_url: "#"
install_cmd: "cargo add quanta-sketchlib"
---

## Overview

**SketchLib** provides mergeable, deterministic probabilistic data structures engineered for high-throughput telemetry and network monitoring pipelines.

### Included Data Structures

* **UltraLogLog & HyperLogLog++** with AVX-512 register compression.
* **KLL & t-Digest Quantile Sketches** with mathematically bounded rank error.
* **Count-Min Sketch with Conservative Update** for skewed frequency estimation.
