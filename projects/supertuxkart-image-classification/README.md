# Image classification in SuperTuxKart

**UT Austin Deep Learning, Spring 2025 · PyTorch, torchvision, TensorBoard**

## Goal

Classify images from the SuperTuxKart simulator into six course-defined categories. The project used the course's dataset and starter files.

## Approach

- Used a compact convolutional network with three convolution and max-pooling stages, followed by a small fully connected classifier.
- Trained with Adam and cross-entropy, keeping training and validation data separate.
- Logged training loss and training and validation accuracy in TensorBoard to see whether improvement held up on images outside the training split.

## Results

One saved 50-epoch run with a checkpoint reached **91.05% peak validation accuracy** and ended at **90.57% validation accuracy**. These values are from the existing TensorBoard log. They are not a test-set score or a fresh reproduction.

## What I would check next

A per-class error breakdown would show which categories the model confuses. Testing on new tracks or rendering conditions would show how much the model depends on the simulator scenes it already saw.

This case study does not redistribute course source, dataset images, trained weights, or raw logs.
