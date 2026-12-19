# Classifying BBC news articles

**UT Austin graduate project · Python, TensorFlow/Keras, Gensim, BERTopic**

## Question

If a publisher already has a set of categories, should it train a classifier or ask a topic model to discover groups? I explored both approaches using archived BBC stories in five categories: business, entertainment, politics, sport, and technology.

## Experiment

- Trained a supervised CNN-RNN on the labeled articles. The implementation used a stratified 80/20 train-test split to retain each category's representation.
- Used LDA and BERTopic for unsupervised topic discovery. The LDA pipeline included tokenization, stop-word filtering, and lemmatization. Compared the two topic models on coherence and reviewed their representative terms.
- Evaluated the classifier with held-out accuracy, precision, recall, F1, and a confusion matrix. Kept those metrics separate from topic coherence: they answer different questions.

## Results

| Experiment | Reported result |
|---|---:|
| CNN-RNN held-out accuracy | 95.73% |
| CNN-RNN F1 | 0.9576 |
| LDA topic coherence | 0.4452 |
| BERTopic topic coherence | 0.3374 |

In this run, LDA did not recover a distinct politics topic, and some of its top terms were too generic to be useful labels. The classifier performed well on the predefined categories. That does not make accuracy and coherence directly comparable, and one holdout from one corpus does not establish generalization to other publishers or time periods.

## Engineering takeaway

Use a supervised classifier when the labels are already defined. Use topic models to explore a corpus or discover emerging categories, then have a human inspect the clusters. A useful follow-up would test stability across seeds and performance on news from a different time period.

This is a summary of the original project; no course files, trained weights, or news text are redistributed here.
