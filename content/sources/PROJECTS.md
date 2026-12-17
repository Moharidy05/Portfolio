# Core Domains

Computer Vision and Deep Learning, Systems Programming, Computational Geometry, Unity Game Development, Desktop Applications, Scientific Computing, and Interactive Web Experiences.

## CV Multi-Stage Recognition Pipeline
**One-liner:** An end-to-end computer vision pipeline that classifies, segments, detects, and recognizes birds and pets across 17,264 images.
- **Problem & Solution:** Unifies three related visual-recognition tasks—parent species classification, semantic segmentation, bird object detection, and open-set few-shot pet/bird recognition—behind a fixed-split data backbone and CLI that runs them independently or as an integrated pipeline.
- **Tech Stack:** Python, PyTorch, torchvision, EfficientNet, ResNet, U-Net, Faster R-CNN, MobileNetV3, OpenCV, NumPy, pandas, scikit-learn, Pillow, Matplotlib.
- **Key Highlights & Metrics:**
  - Covers 195 bird species, 9 cat breeds, and 21 dog breeds from 17,264 total images.
  - Uses leakage-free, reproducible stratified splits with seed `42` and seven externally hosted trained checkpoints.
  - Separates stage-specific source code, reports, outputs, and model weights while providing both integrated and few-shot CLI workflows.
  - Built by a team, with the Stage 0 data backbone and fixed-split pipeline plus unified CLI and test scripts authored by Mohamed Hany.
- **Status / Role:** Completed; Team project, with leadership of the shared data pipeline and integration layer.

## Neural-Networks-Proj
**One-liner:** A from-scratch and transfer-learning benchmark suite for 11-class top-view scene classification, achieving 98.87% with an ensemble.
- **Problem & Solution:** Compares several custom neural architectures under a common stratified dataset and evaluation protocol, then combines calibrated predictions into an ensemble for reliable 11-class aerial scene classification.
- **Tech Stack:** Python, PyTorch, NumPy, pandas, scikit-learn, Pillow, tqdm, Matplotlib, Seaborn, Jupyter Notebook.
- **Key Highlights & Metrics:**
  - Evaluates 11,476 training images and 1,100 test images using a unified 80/20 split with seed `42`.
  - Implements a VGG-style CNN, multi-scale dilated CNN, custom DenseNet, ConvMixer with attention, and supplementary ResNet50.
  - Reaches 98.87% 1,100-row submission accuracy with 8-view D4 test-time augmentation; the five-model ensemble reports dense-resolution F1 of 0.9712.
  - Includes Windows automation for training, validation, calibrated ensembling, prediction, and report generation.
- **Status / Role:** Completed; Team project, with multiple model owners and an ensemble-level submission.

## FOS Operating System Project
**One-liner:** A substantial kernel and user-environment implementation for the Bochs emulator, spanning boot, memory, scheduling, and system libraries.
- **Problem & Solution:** Extends an educational operating-system codebase into a runnable low-level environment, separating kernel internals, boot logic, libraries, configuration, and user programs while supporting debugging and modern GCC builds.
- **Tech Stack:** C, Assembly, GNU Make, Bochs, GDB, linker scripts, Perl build tooling, GNU GCC, BIOS/VGA artifacts.
- **Key Highlights & Metrics:**
  - Contains 253 tracked source, build, emulation, and configuration artifacts across `boot`, `kern`, `lib`, `conf`, and `user`.
  - Implements work below the application layer, including kernel sources, system libraries, device/console setup, and user-side programs.
  - Provides a Bochs configuration pair for normal and debugging execution plus an Eclipse/Make/GDB toolchain.
- **Status / Role:** Completed; Solo course project.

## Game-Dev: Last Spark
**One-liner:** A Unity 3D game project combining player controls, enemy AI, navigation, animation, interactable zones, and a complete menu/game-loop structure.
- **Problem & Solution:** Builds an end-to-end playable Unity experience rather than isolated mechanics, with scene management, reusable prefabs and materials, player interactions, enemy sensing and behavior, and HUD/menu state.
- **Tech Stack:** Unity, C#, Unity AI Navigation/NavMesh, ShaderLab, HLSL, Unity Input System, TextMesh Pro.
- **Key Highlights & Metrics:**
  - Includes 247 tracked Unity assets and project files, including scenes, prefabs, materials, animations, audio, scripts, and navigation data.
  - Implements player, enemy AI, enemy sensors, animation, collision, lighting, waypoint following, interactable/kill/win zones, and game/UI managers.
  - Contains dedicated menu, test-level, and main-level scenes plus a Unity solution/project configuration.
- **Status / Role:** Active; Solo project.

## Computational Geometry Desktop Application
**One-liner:** A WPF desktop application that visualizes geometric datasets and executes tested computational geometry algorithms.
- **Problem & Solution:** Provides an interactive Windows workspace for drawing points, segments, and polygons, choosing algorithms, visualizing results, and loading or saving datasets in a custom `.cgds` format.
- **Tech Stack:** C#, WPF, .NET Framework 4.8, MSTest, MSBuild, NuGet.
- **Key Highlights & Metrics:**
  - Implements Graham Scan, Extreme Segments, and Extreme Points with corresponding MSTest coverage.
  - Separates the GUI, reusable algorithm framework, geometry utilities, `.cgds` translation, and unit-test projects.
  - Dynamically discovers algorithm classes derived from a shared `Algorithm` interface and supports polygon and segment drawing workflows.
- **Status / Role:** Completed for the implemented algorithms; Solo project. Jarvis March, incremental hull, Quick Hull, sweep-line, and triangulation classes remain starter implementations.

## Industrial Defect Inspector
**One-liner:** A Streamlit quality-control application that classifies manufactured mechanical parts as acceptable or defective from uploaded images.
- **Problem & Solution:** Replaces slow manual inspection of cast parts with real-time browser-based inference using an image classification model and a clear pass/fail confidence result.
- **Tech Stack:** Python, Streamlit, TensorFlow, Keras, MobileNetV2, Pillow, NumPy.
- **Key Highlights & Metrics:**
  - Uses transfer learning with MobileNetV2 for binary surface-integrity classification.
  - Resizes and normalizes uploaded RGB images into a 224 x 224 model input.
  - Returns both defect/OK labels and confidence scores in a deployable Streamlit interface.
  - Ships TensorFlow `.keras` and `.h5` trained model artifacts plus dependency and container configuration.
- **Status / Role:** Completed; Solo project.

## Interactive 3D Portfolio
**One-liner:** A vanilla JavaScript portfolio that turns project summaries into responsive, interactive Three.js visualizations.
- **Problem & Solution:** Presents a machine-learning and software portfolio as an immersive client-side experience instead of a static résumé, with dedicated deep-dive pages and project-specific WebGL scenes.
- **Tech Stack:** HTML5, CSS3, JavaScript ES6+, Three.js r128, Prism.js, Font Awesome, Google Fonts, EmailJS.
- **Key Highlights & Metrics:**
  - Uses custom Three.js geometries for heart, EOG, signal-processing, and simulation project representations.
  - Applies `IntersectionObserver`, `requestAnimationFrame` resource throttling, touch handling, responsive viewport scaling, and accessibility focus styles.
  - Provides dedicated project pages for ML and signal-processing work with syntax highlighting and contact integration.
- **Status / Role:** Completed; Solo project.

## Heart Disease Prediction System
**One-liner:** A clinical risk-prediction pipeline comparing tuned classifiers and a custom KNN implementation on heart-disease data.
- **Problem & Solution:** Cleans and engineers clinical records, evaluates multiple classifiers, and applies cross-validation to select accurate cardiovascular disease-risk models.
- **Tech Stack:** Python, pandas, NumPy, scikit-learn, Matplotlib, Seaborn.
- **Key Highlights & Metrics:**
  - Implements preprocessing, outlier handling, feature engineering, one-hot encoding, and ANOVA feature selection.
  - Benchmarks Logistic Regression, SVM, Decision Tree, and scikit-learn/custom KNN implementations.
  - Uses GridSearchCV with five-fold cross-validation and accuracy-based model selection.
- **Status / Role:** Completed; Solo project.

<!-- Borderline candidates to review -->
- **MRI_Prediction:** Large image dataset and separate scripts/notebooks, but the README and application code provide too little evaluation evidence for a main showcase entry.
- **Tomato-Disease-XGboost:** Includes an XGBoost model, Streamlit app, and trained artifact; borderline because the README and notebook-based analysis are minimal.
- **EOG-Signal_Processing:** A substantial custom EOG processing script, but it is a small two-file repository without a README or documented metrics.
- **Digital-Signal-Processing:** A menu-driven NumPy/Matplotlib signal framework; useful, but currently a small menu/tooling project rather than an end-to-end system.
- **RealEstatePortal / Property-Management-system:** Substantial C++ desktop-style management code, but the repositories overlap and lack README-level evidence of testing or a distinct architectural outcome.
