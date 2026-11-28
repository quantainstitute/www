---
title: "Verifiable Neural Surrogates for Partial Differential Equations with Certified Error Bounds"
authors: "A. Lindqvist, H. Al-Mansoor, M. K. Chen"
date: 2025-11-10
venue: "NeurIPS 2025"
area: "Applied AI"
arxiv_id: "2511.11204"
pdf_url: "#"
code_url: "https://github.com/quantainstitute/cert-pde"
abstract: >-
  Neural operators accelerate scientific simulation by orders of magnitude, yet lack rigorous accuracy guarantees required for safety-critical engineering. We formulate a hybrid residual-projection architecture paired with interval bound propagation that outputs both a surrogate solution and a mathematically certified $L_2$ error upper bound at inference time.
bibtex: |
  @inproceedings{lindqvist2025verifiable,
    title={Verifiable Neural Surrogates for Partial Differential Equations with Certified Error Bounds},
    author={Lindqvist, Astrid and Al-Mansoor, Hadi and Chen, Ming-Kai},
    booktitle={Advances in Neural Information Processing Systems},
    year={2025}
  }
---

## Methodology

By enforcing conservation laws directly in the spectral projection layer, our surrogate guarantees that residual norms $\|\mathcal{N}(u_\theta) - f\|_{L_2}$ remain strictly bounded across out-of-distribution boundary conditions.
