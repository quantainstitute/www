---
title: "TensorVerify"
tagline: "Formal verification and bound propagation toolkit for scientific neural networks."
version: "v1.2.0"
language: "Python / C++"
license: "MIT"
repo_url: "https://github.com/quantainstitute/tensorverify"
docs_url: "#"
install_cmd: "pip install tensorverify"
---

## Overview

**TensorVerify** computes provable input-output bounds and conservation invariants for neural networks exported to ONNX or PyTorch TorchScript.

### Capabilities

* **Branch-and-Bound Linear Relaxation:** Tightens activation bounds across deep residual and spectral layers.
* **Physical Invariant Checks:** Verifies mass conservation, energy dissipation, and monotonicity constraints over continuous input domains.
* **Hardware Acceleration:** CUDA-accelerated bound propagation kernels capable of verifying networks with up to $10^6$ parameters in seconds.
