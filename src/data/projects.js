import translationPipeline from "../assets/project-evidence/translation-pipeline.svg";
import translationMetrics from "../assets/project-evidence/translation-sft-metrics.svg";
import toxicPipeline from "../assets/project-evidence/toxic-classification-pipeline.svg";
import toxicBalance from "../assets/project-evidence/toxic-training-label-balance.png";
import toxicComparison from "../assets/project-evidence/toxic-validation-model-comparison.svg";
import ocrArchitecture from "../assets/project-evidence/ocr-architecture.svg";
import ocrTraining from "../assets/project-evidence/ocr-training-metrics.svg";
import pagerankPipeline from "../assets/project-evidence/pagerank-pipeline.svg";
import pagerankConvergence from "../assets/project-evidence/pagerank-convergence.png";
import pagerankRuntime from "../assets/project-evidence/pagerank-iteration-runtime.png";
import tabuVideo from "../assets/project-evidence/vrptw-day1-tabu-search.mp4";
import lnsVideo from "../assets/project-evidence/vrptw-day1-large-neighborhood-search.mp4";

export const projects = [
  {
    id: "machine-translation",
    slug: "machine-translation",
    title: "Vietnamese–English Neural Machine Translation",
    category: "Applied AI & NLP",
    status: "completed",
    visibility: "featured",
    featuredOrder: 1,
    card: {
      objective: "Build and evaluate a Vietnamese-to-English translation pipeline, from fine-tuning to an inference application.",
      approach: "Fine-tuned ViT5-base across supervised and preference-optimization experiments, then connected inference to a web application.",
      highlights: [
        { value: "66.51", label: "BLEU · saved 200K original-SFT evaluation", caveat: "Saved notebook evaluation; sample and split provenance are incomplete." },
        { value: "4,712", label: "preference records" },
        { value: "6", label: "training configurations" },
      ],
    },
    technologies: ["ViT5", "PyTorch", "Transformers", "TRL", "FastAPI"],
    thumbnail: { src: translationPipeline, alt: "Translation workflow from parallel data through ViT5 fine-tuning and inference" },
    summary: "An end-to-end Vietnamese-to-English translation workflow spanning data preparation, model fine-tuning, evaluation, and an application interface.",
    contribution: "I developed the translation pipeline, trained and evaluated the model variants, prepared preference data, and published a Hugging Face checkpoint. Training used Kaggle T4 GPUs.",
    metrics: [
      { value: "66.5137", label: "BLEU", context: "200K original-data SFT · saved notebook evaluation; exact evaluation sample and split fingerprint are incomplete." },
      { value: "78.5580", label: "chrF", context: "Same saved 200K original-SFT evaluation." },
      { value: "0.8401", label: "ROUGE-L", context: "Same saved 200K original-SFT evaluation." },
      { value: "6.1610", label: "Perplexity", context: "Same saved 200K original-SFT evaluation." },
    ],
    overview: "I built a Vietnamese-to-English translation workflow using ViT5-base, covering parallel-data preparation, supervised fine-tuning, preference optimization, saved-metric evaluation, and an application interface connected to inference.",
    sections: [
      { id: "problem", title: "Problem & Objectives", body: "The project explored how supervised fine-tuning configurations and synthetic parallel data behaved in saved experiments, and how preference optimization could be incorporated into the pipeline. The available outputs support describing the experiments, but do not establish a general quality improvement from synthetic data or DPO." },
      { id: "system", title: "System Overview", body: "Parallel text is cleaned and tokenized for ViT5-base. Four SFT configurations cover original and synthetic data in 200K and 400K dataset groups. Two follow-on DPO runs use an SFT-initialized policy and 4,712 preference records. A FastAPI inference service connects to a Next.js application.", media: { src: translationPipeline, alt: "Parallel text flows through preprocessing, ViT5 supervised fine-tuning, optional preference optimization, and FastAPI with a Next.js interface.", caption: "Translation pipeline represented from the inspected source and notebooks." } },
      { id: "data-method", title: "Data & Methodology", body: "The notebooks use VietAI/ViT5-base as a sequence-to-sequence model. Inputs are prefixed for Vietnamese-to-English translation and tokenized with a maximum sequence length of 64. SFT configurations vary by dataset group and training settings. The preference records are loaded from a JSONL file; their generation and labeling provenance are not fully documented. Kaggle T4 GPUs were used for training." },
      { id: "decisions", title: "Technical Decisions", body: "Transformers Seq2SeqTrainer is used for supervised training, followed by TRL DPOTrainer for preference optimization. The inference path is separated into a FastAPI service and a Next.js interface. The deployed demo is an application path; production-ready model serving has not been established." },
      { id: "results", title: "Experiments & Results", body: "The saved 200K original-SFT evaluation reports BLEU 66.5137, chrF 78.5580, ROUGE-L 0.8401, and perplexity 6.1610. Three other SFT metric sets are also preserved. Evaluation sample counts and split fingerprints are incomplete for some outputs. The 200K and 400K groups use different datasets and conditions, so they are not a controlled dataset-size comparison. DPO metric attribution is unresolved; no DPO gain is claimed.", media: { src: translationMetrics, alt: "Saved SFT BLEU, chrF, ROUGE-L, and perplexity metrics for the 200K and 400K experiment groups.", caption: "Saved SFT metrics by dataset group. Evaluation provenance is incomplete, groups are not directly comparable, and the chart makes no DPO improvement claim." } },
      { id: "findings", title: "Key Findings", body: "Synthetic-data comparisons are small and mixed across the saved metrics rather than showing a consistent improvement. Model-graded scores use different sample sizes and an incompletely preserved prompt configuration, so they are not treated as human evaluation." },
      { id: "limits", title: "Limitations & Future Work", body: "Evaluation sample and split provenance are incomplete; synthetic-data filtering and licensing need better records; DPO settings and preference-pair provenance are not sufficiently pinned for reproduction. Future work should preserve data and split fingerprints, pin dependencies and DPO settings, document data licenses and preference-pair construction, and run controlled baselines and ablations on one fixed test set. Add human-reviewed error analysis and verify a successful serving round trip before making serving claims." },
    ],
    resources: [
      { label: "Source repository", href: "https://github.com/nguyentran206/Machine-Translation", kind: "GitHub" },
      { label: "Hugging Face checkpoint", href: "https://huggingface.co/nguyentran206/vit5-translation-vi2en-v2.3", kind: "Hugging Face" },
      { label: "Demo application", href: "https://machine-translation-bay.vercel.app", kind: "Demo", note: "Application demo; production model serving is not established." },
    ],
  },
  {
    id: "toxic-classification",
    slug: "toxic-classification",
    title: "Vietnamese Toxic Comment Classification",
    category: "Applied AI & NLP",
    status: "completed",
    visibility: "featured",
    featuredOrder: 2,
    card: {
      objective: "Identify toxic Vietnamese comments while comparing text-classification approaches.",
      approach: "Combined ViHSD with selected supplementary examples, applied Vietnamese-aware text processing, and compared six TF-IDF classifiers.",
      highlights: [
        { value: "85.4%", label: "Accuracy · sampled validation", caveat: "Stratified sampled-validation benchmark, not test performance." },
        { value: "0.7242", label: "Macro-F1 · sampled validation", caveat: "Same sampled-validation benchmark." },
        { value: "0.8115", label: "Macro-F1 · 3-fold CV", caveat: "Separate cross-validation protocol." },
      ],
    },
    technologies: ["Python", "scikit-learn", "TF-IDF", "Linear SVM", "PyVi"],
    thumbnail: { src: toxicPipeline, alt: "Vietnamese toxic-comment data preparation and TF-IDF model-comparison workflow" },
    summary: "A binary Vietnamese toxic-comment classification study with data augmentation, Vietnamese-aware preprocessing, and model comparison.",
    contribution: "I handled the classification pipeline, including data preparation, text processing, model comparison, and hyperparameter search.",
    metrics: [
      { value: "85.4%", label: "Accuracy", context: "Stratified sampled-validation benchmark using 4,000 training and 1,000 validation examples." },
      { value: "0.7242", label: "Macro-F1", context: "Same sampled-validation benchmark; not a final test result." },
      { value: "0.8115", label: "Macro-F1", context: "Separate three-fold RandomizedSearchCV result on training features." },
    ],
    overview: "This project compares classical machine-learning models for binary Vietnamese toxic-comment classification. It combines a primary Vietnamese dataset with selected supplementary examples and evaluates TF-IDF classifiers through sampled validation and cross-validation.",
    sections: [
      { id: "problem", title: "Problem & Objectives", body: "Classify Vietnamese comments as Toxic or Not Toxic. The original CLEAN, OFFENSIVE, and HATE labels are merged into a binary target, so the model does not distinguish offensive language from hate speech." },
      { id: "system", title: "System Overview", body: "The notebook prepares text, derives TF-IDF features, compares six classifiers, and tunes the strongest candidate using cross-validation.", media: { src: toxicPipeline, alt: "ViHSD and supplementary training data pass through Vietnamese text preprocessing, TF-IDF, classifier comparison, and validation.", caption: "Classification pipeline based on the inspected notebook." } },
      { id: "data-method", title: "Data & Methodology", body: "The saved notebook begins with 24,048 training, 2,672 validation, and 6,680 test examples from ViHSD. It adds 10,000 sampled offensive and 1,785 hate examples to training. After null removal and within-split deduplication, the training split contains 34,435 rows. Preprocessing normalizes teencode, removes emoji and punctuation noise, tokenizes with PyVi, removes stopwords, and lowercases. TF-IDF uses up to 5,000 features, word n-grams 1–2, min_df 3, max_df 0.9, and sublinear term frequency.", media: { src: toxicBalance, alt: "Training label distribution after augmentation and binary remapping: 54.2 percent Toxic and 45.8 percent Not Toxic.", caption: "Saved training-label distribution after data augmentation and binary remapping." } },
      { id: "decisions", title: "Technical Decisions", body: "Six TF-IDF classifiers are compared: Linear SVM, RBF SVM, Logistic Regression, Random Forest, Gradient Boosting, and Multinomial Naive Bayes. The initial benchmark uses stratified sampled subsets. A later 20-candidate, three-fold RandomizedSearchCV uses Macro-F1 for model selection. PhoBERT embeddings are generated in the notebook, but a dependable same-protocol comparison was not saved." },
      { id: "results", title: "Experiments & Results", body: "On the sampled validation benchmark, Linear SVM reports Accuracy 0.854, Macro-F1 0.7242, Macro Precision 0.7598, and Macro Recall 0.7021. The separate search reports best Linear SVM three-fold CV Macro-F1 of 0.8115. These results come from different evaluation protocols. No final test prediction or metric is saved.", media: { src: toxicComparison, alt: "Saved sampled-validation comparison of six TF-IDF classifiers using Accuracy, Macro-F1, Macro Precision, and Macro Recall.", caption: "Six TF-IDF classifiers on the stratified sampled-validation benchmark; this is not final test performance." } },
      { id: "findings", title: "Key Findings", body: "Linear SVM has the strongest saved Macro-F1 in the sampled comparison and the highest reported score in the later CV search. Those values should not be compared directly because the protocols differ. Validation error-analysis code exists, but saved confusion-matrix outputs were not available." },
      { id: "limits", title: "Limitations & Future Work", body: "The held-out test split has not been evaluated in the saved notebook. Training augmentation is evaluated against ViHSD validation/test data, so distribution differences may matter; cross-split duplicate exclusion is not established. Label merging reduces class detail, the supplementary-data license needs documentation, and PhoBERT lacks a reliable matched comparison. Next, evaluate the untouched test split, check cross-split duplicates, report per-class precision/recall/F1 and a confusion matrix, review false positives and false negatives, and compare TF-IDF with PhoBERT under the same protocol." },
    ],
    resources: [
      { label: "Source repository", href: "https://github.com/nguyentran206/Vietnamese-Toxic-Text-Classification", kind: "GitHub" },
      { label: "ViHSD dataset", href: "https://github.com/sonlam1102/vihsd", kind: "Dataset" },
      { label: "Supplementary dataset", href: "https://www.kaggle.com/datasets/trandong2932002/toxic-comment-vietnamese", kind: "Dataset" },
    ],
  },
  {
    id: "delivery-optimization",
    slug: "delivery-optimization",
    title: "Last-Mile Delivery Route Optimization: Tabu Search vs. LNS (CVRP)",
    category: "Optimization",
    status: "completed",
    visibility: "selected",
    featuredOrder: null,
    card: {
      objective: "Reduce total route distance across daily delivery instances while respecting vehicle weight and volume capacity.",
      approach: "Compared Tabu Search and Large Neighborhood Search from a shared Insertion Heuristic initialization, with Clarke–Wright as a heuristic comparison.",
      highlights: [
        { value: "9", label: "daily instances" },
        { value: "3", label: "heuristic approaches" },
        { value: "2", label: "capacity constraints" },
      ],
    },
    technologies: ["Python", "NumPy", "pandas", "Tabu Search", "LNS"],
    thumbnail: { src: tabuVideo, type: "video", alt: "Day-one Tabu Search route visualization from the project" },
    summary: "A heuristic delivery-routing study comparing Tabu Search and Large Neighborhood Search on nine daily instances.",
    contribution: null,
    metrics: [
      { value: "9", label: "Daily instances", context: "The inspected notebook compares nine daily delivery instances." },
      { value: "Weight + volume", label: "Capacity constraints", context: "The implementation checks vehicle weight and volume; time windows are not enforced." },
      { value: "Tabu Search + LNS", label: "Compared methods", context: "Both methods use an Insertion Heuristic initialization; Clarke–Wright is also included as a heuristic comparison." },
    ],
    overview: "This team project compares heuristic methods for capacity-constrained last-mile routing. The inspected implementation handles vehicle capacity, but does not enforce time-window feasibility.",
    sections: [
      { id: "problem", title: "Problem & Objectives", body: "Reduce total travel distance while respecting vehicle weight and volume limits. Project materials also refer to CVRPTW/VRPTW, but the feasibility code does not check earliest/latest arrival times. This portfolio describes the implemented problem as a CVRP variant." },
      { id: "system", title: "System Overview", body: "An Insertion Heuristic initializes both Tabu Search and Large Neighborhood Search. Clarke–Wright savings is included as another heuristic comparison. The project includes route visualizations for individual days.", media: { src: tabuVideo, type: "video", alt: "Tabu Search route visualization for day one", caption: "Day-one route visualization. Positions are reconstructed from distance matrices using MDS; this schematic is not a geographic map." } },
      { id: "data-method", title: "Data & Methodology", body: "The notebook references the Delivering Data real-world last-mile dataset and evaluates nine daily instances with roughly 63–84 orders per day. Weight capacity is 500 and volume capacity is 3. Earliest arrival, latest arrival, and service-time fields are loaded but are not used in route-feasibility checks; service time is not included in the reported travel-time sum." },
      { id: "decisions", title: "Technical Decisions", body: "Tabu Search explores relocate, swap, and lambda-interchange moves with tabu tenure 10, a candidate list of 20, aspiration, and a stop after 15 iterations without improvement, up to 100 iterations. LNS uses random and worst-route destroy-and-rebuild operations, with 200 iterations in the final notebook comparison. Clarke–Wright savings is included as a heuristic comparison. No Solomon heuristic implementation was found." },
      { id: "results", title: "Experiments & Results", body: "The notebook and report preserve different LNS distance and runtime tables. The report narrative also conflicts with its runtime tables. Both methods list the same vehicle count on each of the nine notebook days, but no definitive distance winner is shown until the run discrepancy is reconciled. The saved stochastic comparison is a single run without repeated seeds or uncertainty estimates." },
      { id: "findings", title: "Key Findings", body: "The artifacts support a comparison of heuristic implementations over nine instances and consistent vehicle counts in the notebook table. They do not support a time-window feasibility claim or a definitive distance/runtime advantage." },
      { id: "limits", title: "Limitations & Future Work", body: "Time windows and service time are not enforced despite the source fields and project naming. Notebook and report results need reconciliation; runtime needs a consistent environment and repeated runs. Future work should implement and independently validate time-window constraints, run fixed-seed experiments, report uncertainty and benchmark settings, and evaluate against operational dispatch requirements." },
    ],
    mediaGallery: [
      { src: tabuVideo, type: "video", alt: "Tabu Search route visualization for day one", caption: "Tabu Search · day one · schematic MDS layout from distance data, not a geographic map." },
      { src: lnsVideo, type: "video", alt: "Large Neighborhood Search route visualization for day one", caption: "Large Neighborhood Search · day one · schematic MDS layout from distance data, not a geographic map." },
    ],
    resources: [{ label: "Project repository", href: "https://github.com/nguyentran206/VRPTW-Optimization-in-LMD", kind: "GitHub" }],
  },
  {
    id: "document-ocr",
    slug: "document-ocr",
    title: "Document OCR with CNN–Transformer Decoder",
    category: "Computer Vision",
    status: "completed",
    visibility: "selected",
    featuredOrder: null,
    card: {
      objective: "Explore character-level text recognition from grayscale document images.",
      approach: "Adapted a ResNet18 visual encoder and connected its features to an autoregressive character Transformer decoder.",
      highlights: [
        { value: "ResNet18", label: "adapted visual encoder" },
        { value: "3 layers", label: "Transformer decoder" },
        { value: "8 heads", label: "decoder attention" },
      ],
    },
    technologies: ["PyTorch", "ResNet18", "Transformer", "PIL"],
    thumbnail: { src: ocrArchitecture, alt: "Grayscale document image to ResNet18 encoder and character Transformer decoder architecture" },
    summary: "An encoder–decoder OCR experiment using a grayscale ResNet18 feature extractor and character-level Transformer decoding.",
    contribution: null,
    metrics: [
      { value: "25", label: "Logged epochs", context: "Training trace only; the loader used for validation and checkpoint selection is not an independent test set." },
      { value: "1.4465", label: "Lowest loader loss", context: "Recorded at epoch 20 on the loader used for validation and checkpoint selection; not an OCR benchmark." },
    ],
    overview: "This project explores a character-level OCR architecture that maps grayscale document images to text sequences. The available notebook contains training logs but no dataset, trained weights, or independent evaluation results.",
    sections: [
      { id: "problem", title: "Problem & Objectives", body: "Recognize text in document images by combining visual feature extraction with sequence decoding. The notebook references SROIE2019 paths, but the dataset and its usage terms are not included in the available project materials." },
      { id: "system", title: "System Overview", body: "A one-channel ResNet18 encoder extracts visual features, projects them to 512 dimensions, and adds two-dimensional positional information. A character-level Transformer decoder uses causal self-attention and cross-attention.", media: { src: ocrArchitecture, alt: "OCR architecture: 256 by 256 grayscale input, adapted ResNet18 encoder, 512-dimensional projection with positional encoding, and a three-layer Transformer decoder.", caption: "Architecture diagram derived from the inspected notebook; no sample prediction is shown." } },
      { id: "data-method", title: "Data & Methodology", body: "Images are resized to 256×256, converted to grayscale, sharpened, and transformed to tensors. Word annotations are combined into a text sequence per image. The decoder uses 512-dimensional embeddings, eight attention heads, three layers, and a maximum sequence length of 1,350. Training uses Adam at 1e-4 and cross-entropy with PAD ignored." },
      { id: "decisions", title: "Technical Decisions", body: "The pretrained ResNet18 classifier and pooling tail are removed, the first convolution is adapted for one-channel inputs, and a 1×1 projection maps the visual features to the decoder dimension. Greedy decoding is used for inference. Early stopping uses patience 5 and min_delta 1e-4." },
      { id: "results", title: "Experiments & Results", body: "The notebook has 25 saved epochs. At epoch 25 it records training loss 0.6625 and token accuracy 0.6304; the lowest loader loss, 1.4465, is at epoch 20. The same loader is used for validation, early stopping, and checkpoint selection. These traces are not independent test metrics, and token accuracy is not exact-sequence OCR quality.", media: { src: ocrTraining, alt: "Saved OCR training and loader loss with token accuracy over 25 epochs; the loader is used for validation and checkpoint selection.", caption: "Training trace only. The evaluation loader participates in validation and checkpoint selection; this is not independent test accuracy." } },
      { id: "findings", title: "Key Findings", body: "The notebook demonstrates an implemented CNN–Transformer training workflow, but saved artifacts do not establish generalization or full-sequence recognition quality. No CER, WER, exact-match score, or approved input/prediction example is available." },
      { id: "limits", title: "Limitations & Future Work", body: "The evaluation loader's role in checkpoint selection prevents an independent test claim. Dataset access and license, weights, and qualitative predictions are absent. Establish separate train, validation, and test splits; keep the test split untouched until final evaluation; report CER, WER, and exact match; and add a de-identified example only when publication permission is confirmed." },
    ],
    resources: [{ label: "Project repository", href: "https://github.com/nguyentran206/OCR-with-CNN-Transformer-Decoder", kind: "GitHub" }],
  },
  {
    id: "pagerank",
    slug: "pagerank",
    title: "Web Graph Analysis & PageRank with PySpark",
    category: "Data Processing",
    status: "completed",
    visibility: "selected",
    featuredOrder: null,
    card: {
      objective: "Crawl a university website, form a directed link graph, and compute page importance with Spark.",
      approach: "Built a same-host crawler and iterative PageRank aggregation with PySpark DataFrames.",
      highlights: [
        { value: "423", label: "pages" },
        { value: "6,373", label: "directed links" },
        { value: "14", label: "iterations · tolerance not reached", caveat: "Stopped at the configured maximum before reaching epsilon." },
      ],
    },
    technologies: ["PySpark", "Spark DataFrames", "Python", "BeautifulSoup", "Requests"],
    thumbnail: { src: pagerankPipeline, alt: "Same-host website crawl, link graph construction, and iterative PySpark PageRank workflow" },
    summary: "A crawl-to-ranking workflow that builds a university website graph and computes PageRank with Spark DataFrames.",
    contribution: null,
    metrics: [
      { value: "423", label: "Pages", context: "Distinct URLs in the saved crawl output." },
      { value: "6,373", label: "Directed links", context: "Edges in the saved website graph." },
      { value: "14", label: "Iterations", context: "Maximum iteration reached; final difference 0.0007488 remained above tolerance 1e-5." },
    ],
    overview: "This project implements a same-host website crawl and a PySpark DataFrame workflow for iterative PageRank computation. The saved graph has 423 pages and 6,373 directed links.",
    sections: [
      { id: "problem", title: "Problem & Objectives", body: "Represent pages and hyperlinks as a directed graph, then rank pages using their link structure. The saved notebook covers one university website and does not compare the resulting ordering with an external ground truth." },
      { id: "system", title: "System Overview", body: "The workflow crawls same-host pages, records directed links, computes source outdegree, aggregates rank contributions by destination, and applies the damping and dangling-mass terms in Spark.", media: { src: pagerankPipeline, alt: "Crawl, filter and normalize internal links, build an edge graph, then calculate PageRank with PySpark DataFrames.", caption: "Crawl-to-ranking workflow based on the inspected notebook." } },
      { id: "data-method", title: "Data & Methodology", body: "A breadth-first crawl starts at it.tdtu.edu.vn, normalizes query strings and fragments, and skips common static-file extensions. The saved graph contains 423 pages and 6,373 directed edges. PageRank uses damping factor 0.85; rank contributions are grouped by destination and dangling mass is redistributed uniformly. Intermediate ranks are persisted with MEMORY_AND_DISK." },
      { id: "decisions", title: "Technical Decisions", body: "The computation uses Spark DataFrames for outdegree calculation and destination aggregation. The configured stopping rule uses tolerance 1e-5 and a maximum of 14 iterations. The crawl's date, politeness policy, and reproducibility settings are not fully recorded." },
      { id: "results", title: "Experiments & Results", body: "The saved iteration difference decreases from 1.038375 to 0.000748811794 at iteration 14. Because the final value remains above 1e-5, the run reaches its iteration cap without meeting the configured convergence criterion.", media: { src: pagerankConvergence, alt: "PageRank iteration difference falls across 14 iterations but remains above the configured 1e-5 tolerance at the iteration cap.", caption: "Saved convergence trace. The configured tolerance is not reached before the 14-iteration cap." } },
      { id: "findings", title: "Key Findings", body: "The notebook demonstrates graph construction and iterative PageRank with Spark DataFrames on a 423-page crawl. The available outputs do not establish ranking quality or large-scale performance.", media: { src: pagerankRuntime, alt: "Saved execution time chart by PageRank iteration, with a sharp increase near the iteration cap.", caption: "Saved per-iteration runtime chart; hardware and repeated benchmark context are not available." } },
      { id: "limits", title: "Limitations & Future Work", body: "This is a small, single-site graph. Crawl policy and date are incompletely documented, the saved run stops before its configured tolerance, and no external ranking-quality or scale benchmark is available. Future work should preserve crawl snapshots and policies, validate ranking against a baseline, and benchmark increasing graph sizes with recorded hardware and repeated runs." },
    ],
    resources: [{ label: "Project repository", href: "https://github.com/nguyentran206/Page-Rank-with-PySpark", kind: "GitHub" }],
  },
];

export const featuredProjects = projects
  .filter((project) => project.visibility === "featured" && project.featuredOrder !== null)
  .sort((a, b) => a.featuredOrder - b.featuredOrder);

export const selectedProjects = projects.filter((project) => project.visibility !== "hidden");
