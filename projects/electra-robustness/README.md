# Testing ELECTRA-small on contrast examples

**UT Austin graduate project · Python, PyTorch, Hugging Face Transformers**

## Question

Does a natural language inference model still make the right prediction when a small edit changes what a sentence implies? An ordinary benchmark score can hide poor performance near that boundary.

## Experiment

- Used ELECTRA-small and the Stanford Natural Language Inference dataset as the starting point. The model classifies a premise and hypothesis as entailment, contradiction, or neutral.
- Compared a standard training run with a variant using synonym-based data augmentation. The project code includes augmentation paths using WordNet-backed tools.
- Examined contrasting sentence pairs to see whether the model tracked meaning rather than leaning on superficial cues.

## What the study found

The project report describes a small improvement on the contrast examples after augmentation. It is an exploratory result, not evidence of general robustness. A synonym swap can also change the intended meaning or label, which limits how much noisy examples can tell us.

## Engineering takeaway

Keep a standard benchmark and a deliberately harder test set. Validate augmented labels, keep training variants comparable, and report what changed on the stress test separately from ordinary accuracy.

This is a summary of the original project. It does not redistribute course files, datasets, or model weights.
