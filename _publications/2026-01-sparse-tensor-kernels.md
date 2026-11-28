---
title: "Automated Synthesis of Block-Sparse Tensor Kernels via Polyhedral Compilation"
authors: "D. Okafor, S. Takahashi, E. Vance"
date: 2026-01-22
venue: "ASPLOS 2026"
area: "Computation"
arxiv_id: "2601.04119"
pdf_url: "#"
code_url: "https://github.com/quantainstitute/poly-sparse"
abstract: >-
  Unstructured and semi-structured sparsity in scientific computing and deep learning often fails to yield wall-clock speedups due to irregular memory access patterns. We introduce a polyhedral compiler pass that automatically tiles, packs, and lowers dynamic block-sparse tensor expressions into vectorized SIMD and tensor-core instructions, achieving up to 84% of theoretical hardware peak throughput.
bibtex: |
  @inproceedings{okafor2026automated,
    title={Automated Synthesis of Block-Sparse Tensor Kernels via Polyhedral Compilation},
    author={Okafor, David and Takahashi, Kenji and Vance, Elena},
    booktitle={Proceedings of the 31st ACM International Conference on Architectural Support for Programming Languages and Operating Systems},
    year={2026}
  }
---

## Overview

Given a sparse tensor contraction $C_{ij} = \sum_k A_{ik} B_{kj}$ where $A$ exhibits dynamic block sparsity, our intermediate representation lowers index-matching logic directly into hardware-native mask registers.
