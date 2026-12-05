const questionSets = {
  python: [
    { q: 'What is a function mainly used for?', options: ['To group reusable instructions', 'To permanently store a file', 'To install Python'], answer: 0, why: 'Functions let you name and reuse a block of instructions.' },
    { q: 'Which structure stores key-value pairs?', options: ['List', 'Dictionary', 'String'], answer: 1, why: 'A dictionary maps keys to values.' },
    { q: 'What does a loop help a program do?', options: ['Repeat instructions', 'Rename a variable', 'Open a browser'], answer: 0, why: 'Loops repeat instructions while a condition or sequence applies.' },
    { q: 'Why handle an expected error?', options: ['To give a useful response when something goes wrong', 'To make the program slower', 'To remove all functions'], answer: 0, why: 'Error handling lets a program respond gracefully to expected problems.' },
    { q: 'What does a Git commit represent?', options: ['A saved change in project history', 'A Python data type', 'A running server'], answer: 0, why: 'Commits record changes to a repository over time.' },
    { q: 'What does importing a module let you do?', options: ['Use code defined elsewhere', 'Skip all syntax rules', 'Turn a list into a file'], answer: 0, why: 'Imports make code and tools from modules available.' },
  ],
  data: [
    { q: 'What is a DataFrame?', options: ['A table-like data structure', 'A Python loop', 'A model accuracy score'], answer: 0, why: 'A pandas DataFrame stores data in labeled rows and columns.' },
    { q: 'Why inspect data types after loading a CSV?', options: ['To catch columns interpreted in an unsuitable format', 'To train a neural network automatically', 'To hide missing values'], answer: 0, why: 'Data may be read as the wrong type, which affects analysis and modelling.' },
    { q: 'What does grouping data help you do?', options: ['Summarise records by category', 'Install a library', 'Create a Git branch'], answer: 0, why: 'Grouping lets you calculate summaries for each category.' },
    { q: 'What should you do with missing values?', options: ['Inspect them and choose a justified treatment', 'Always replace them with zero', 'Ignore every row in the dataset'], answer: 0, why: 'The right treatment depends on what is missing and why.' },
    { q: 'What is NumPy commonly used for?', options: ['Numerical arrays and calculations', 'Web page layout', 'Version control'], answer: 0, why: 'NumPy provides efficient numerical arrays and operations.' },
  ],
  ml: [
    { q: 'What is a feature in supervised learning?', options: ['An input used to make a prediction', 'The final grade for a course', 'A type of file'], answer: 0, why: 'Features are input variables provided to a model.' },
    { q: 'Why keep test data separate from training data?', options: ['To estimate performance on unseen examples', 'To make the dataset larger', 'To avoid choosing a model'], answer: 0, why: 'A separate test set gives a less biased estimate of generalisation.' },
    { q: 'When is recall especially useful?', options: ['When missing positive cases is costly', 'When every prediction must be a number', 'When no labels exist'], answer: 0, why: 'Recall measures how many actual positive cases were found.' },
    { q: 'What is overfitting?', options: ['Learning training details that do not generalise well', 'Using too few columns in a CSV', 'A model that cannot be saved'], answer: 0, why: 'An overfit model performs well on training data but poorly on new data.' },
    { q: 'What does a loss function measure?', options: ['How far predictions are from desired outputs', 'How many files a project contains', 'How fast a computer is'], answer: 0, why: 'Loss quantifies prediction error for model training.' },
    { q: 'What is cross-validation used for?', options: ['Comparing model performance across data splits', 'Converting Python to Java', 'Cleaning up a Git repository'], answer: 0, why: 'Cross-validation tests model performance on multiple held-out folds.' },
  ],
  deep: [
    { q: 'What is a tensor in PyTorch?', options: ['A multi-dimensional array', 'A web server route', 'A Python comment'], answer: 0, why: 'Tensors are PyTorch’s core data structure for numerical values.' },
    { q: 'What does an optimizer do during training?', options: ['Updates model parameters to reduce loss', 'Labels all training examples', 'Converts a model to a website'], answer: 0, why: 'Optimizers adjust model parameters based on gradients.' },
    { q: 'What does a training loop usually repeat?', options: ['Predict, calculate loss, update parameters', 'Install, uninstall, restart', 'Read, print, delete'], answer: 0, why: 'Training iteratively makes predictions and updates parameters from loss.' },
    { q: 'Why save a trained model?', options: ['To reuse it without training again', 'To increase its accuracy automatically', 'To replace its training data'], answer: 0, why: 'Saving lets you reload model parameters for later predictions.' },
    { q: 'What is a neural network layer?', options: ['A transformation applied to data in the model', 'A database table', 'A file extension'], answer: 0, why: 'Layers transform representations as data passes through a network.' },
  ],
  llm: [
    { q: 'What is a token?', options: ['A piece of text processed by a language model', 'A server password', 'A model evaluation chart'], answer: 0, why: 'Models process text as tokens, which may be words or word pieces.' },
    { q: 'What do embeddings represent?', options: ['Text as numerical vectors', 'A list of browser tabs', 'A model license'], answer: 0, why: 'Embeddings map text into vectors useful for comparing meaning.' },
    { q: 'What is a pretrained model?', options: ['A model whose parameters were learned before you use it', 'A model with no training', 'A fixed prompt template'], answer: 0, why: 'Pretraining gives a model learned parameters before task-specific use.' },
    { q: 'What is a hallucination in an LLM answer?', options: ['An unsupported or fabricated claim', 'A type of tokenization', 'A correct citation'], answer: 0, why: 'Hallucinations are outputs that sound plausible but lack factual support.' },
    { q: 'Why test a model on different prompts?', options: ['To see where it works and where it fails', 'To make the model larger', 'To remove the need for evaluation'], answer: 0, why: 'Examples reveal useful behaviour and failure patterns.' },
  ],
  rag: [
    { q: 'What does retrieval augmented generation do?', options: ['Finds relevant information and gives it to a model as context', 'Trains a new model from scratch', 'Deletes duplicate documents'], answer: 0, why: 'RAG retrieves relevant content and supplies it to the language model.' },
    { q: 'Why split long documents into chunks?', options: ['To retrieve focused passages that fit model context', 'To change the facts in a document', 'To avoid evaluating answers'], answer: 0, why: 'Chunks let retrieval find a relevant section instead of using an entire document.' },
    { q: 'What does semantic search compare?', options: ['Meaning represented by vectors', 'File names alphabetically only', 'The age of the documents'], answer: 0, why: 'Semantic search uses vector similarity to find related meanings.' },
    { q: 'Why cite retrieved sources in an answer?', options: ['To help users check where claims came from', 'To guarantee every claim is true', 'To avoid loading documents'], answer: 0, why: 'Citations make grounding visible, though users should still verify claims.' },
    { q: 'How can you evaluate retrieval?', options: ['Check whether relevant evidence appears among retrieved passages', 'Measure only the app colour', 'Count how many prompts were written'], answer: 0, why: 'Retrieval quality depends on whether useful evidence is found.' },
    { q: 'What is a useful RAG test question set?', options: ['Questions with expected supporting evidence', 'Only questions the model already answered correctly', 'A random list without references'], answer: 0, why: 'Expected evidence helps assess retrieval and answer correctness.' },
  ],
  api: [
    { q: 'What is an API endpoint?', options: ['A route that accepts a request and returns a response', 'A Python variable name', 'A data cleaning method'], answer: 0, why: 'An endpoint exposes a service at a particular path and method.' },
    { q: 'Why validate request input?', options: ['To reject malformed or unsuitable data clearly', 'To train the model faster', 'To change a GET request to a file'], answer: 0, why: 'Validation catches bad input before it causes confusing failures.' },
    { q: 'What is JSON commonly used for in an API?', options: ['Structured request and response data', 'Styling an HTML page', 'Saving GPU memory'], answer: 0, why: 'JSON is a common format for structured API data.' },
    { q: 'Why handle API errors?', options: ['So callers receive a useful and predictable failure response', 'So requests cannot succeed', 'To skip logging'], answer: 0, why: 'Error handling helps clients respond to failures properly.' },
  ],
  deploy: [
    { q: 'What is a container image?', options: ['A packaged template for running an application', 'A screenshot of a dashboard', 'A test set'], answer: 0, why: 'An image contains the application and its runtime dependencies.' },
    { q: 'Why add logging?', options: ['To understand events and diagnose problems', 'To make errors invisible', 'To replace evaluation'], answer: 0, why: 'Logs help developers understand what happened in a running app.' },
    { q: 'Why review document privacy before deployment?', options: ['Documents may contain information users should not expose', 'Privacy affects button colours', 'Deployment deletes all source data'], answer: 0, why: 'Applications should protect data and avoid exposing sensitive documents.' },
    { q: 'What should a local demo include?', options: ['Repeatable steps to run and try the app', 'Only a screenshot of code', 'A promise of perfect answers'], answer: 0, why: 'A demo should let someone reproduce the main workflow.' },
  ],
  capstone: [
    { q: 'What makes a useful project README?', options: ['Purpose, setup steps, examples, and limitations', 'Only a project title', 'A list of unrelated links'], answer: 0, why: 'A clear README helps others understand and run the project.' },
    { q: 'Why include failure cases in a demo?', options: ['To show realistic limits and how the app behaves', 'To hide the product value', 'To prove every answer is wrong'], answer: 0, why: 'Failure examples communicate how and where the app can be trusted.' },
    { q: 'What is a good next learning step after a capstone?', options: ['Choose a specific gap based on what you found difficult', 'Learn every AI tool at once', 'Stop reviewing model quality'], answer: 0, why: 'A focused next goal builds on evidence from the project.' },
  ],
};

export function getQuiz(topic, seed = 0) {
  const bank = questionSets[topic] || questionSets.ml;
  const start = seed % bank.length;
  return Array.from({ length: Math.min(3, bank.length) }, (_, offset) => bank[(start + offset) % bank.length]);
}
