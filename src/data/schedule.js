export const START_DATE = '2026-12-10';
export const STORAGE_KEY = 'ai-engineer-tracker-v1';

const courses = [
  {
    name: 'Python foundations',
    resource: 'Python for Everybody',
    url: 'https://umsi.py4e.com/',
    days: [
      ['Set up Python and a notebook', 'Install Python or open Google Colab; run your first cell.', 'easy', 'Write a short Python script and save it.'],
      ['Variables, expressions, and conditionals', 'Practise values, calculations, comparisons, and if/else branches.', 'moderate', 'Create a small program that makes a decision from user input.'],
      ['Functions and debugging', 'Define reusable functions and learn to read common error messages.', 'moderate', 'Write and debug three small functions.'],
      ['Loops and strings', 'Practise for/while loops, string methods, and simple text processing.', 'moderate', 'Build a word counter for a short paragraph.'],
      ['Lists and dictionaries', 'Store collections of values and retrieve them by position or key.', 'moderate', 'Represent a small set of learner records with dictionaries.'],
      ['Weekly Python build', 'Review the week and combine the skills in a small command-line quiz or calculator.', 'critical', 'Finish, run, and explain your mini-project.'],
    ],
    quiz: 'python',
  },
  {
    name: 'Python tools and Git',
    resource: 'Kaggle Learn: Python',
    url: 'https://www.kaggle.com/learn/python',
    days: [
      ['Files and error handling', 'Read and write text files; handle expected errors gracefully.', 'moderate', 'Write a program that reads a file and reports useful information.'],
      ['Modules and imports', 'Use the standard library and import code from another file.', 'easy', 'Split a small program into two modules.'],
      ['Git and GitHub basics', 'Learn repositories, commits, and a simple project history.', 'moderate', 'Create a repository and commit a small Python project.'],
      ['Review Python fundamentals', 'Revisit the Python topics that felt least familiar.', 'easy', 'Solve five short practice problems without copying a solution.'],
      ['Kaggle Python lessons', 'Work through functions, collections, loops, and libraries in Kaggle Learn.', 'moderate', 'Complete the course exercises for the topics studied.'],
      ['Publish your first project', 'Finish Kaggle Python exercises and present a small project clearly.', 'critical', 'Add a README with how to run your project and what it does.'],
    ],
    quiz: 'python',
  },
  {
    name: 'Data with NumPy and pandas',
    resource: 'Kaggle Learn: Pandas',
    url: 'https://www.kaggle.com/learn/pandas',
    days: [
      ['NumPy arrays', 'Create arrays and practise indexing, shapes, and basic calculations.', 'moderate', 'Use NumPy to calculate summary values for a small dataset.'],
      ['Load and inspect a CSV', 'Read a CSV with pandas and inspect columns, types, and sample rows.', 'moderate', 'Load a real dataset and describe its rows and columns.'],
      ['Select, filter, and sort', 'Choose relevant rows and columns and order records.', 'moderate', 'Answer three questions by filtering and sorting the dataset.'],
      ['Missing values and data types', 'Identify missing values and choose sensible cleaning steps.', 'critical', 'Clean a small messy dataset and explain your choices.'],
      ['Group and summarise data', 'Group records and calculate counts, means, and other summaries.', 'moderate', 'Produce a short summary table from your dataset.'],
      ['Dataset analysis project', 'Complete Kaggle pandas practice and share a small data analysis.', 'critical', 'Publish a notebook with a question, analysis, and conclusion.'],
    ],
    quiz: 'data',
  },
  {
    name: 'Statistics and first ML model',
    resource: 'StatQuest + Kaggle Intro to ML',
    url: 'https://www.kaggle.com/learn/intro-to-machine-learning',
    days: [
      ['Review and explore your dataset', 'Plot distributions and inspect relationships in your dataset.', 'easy', 'Write down one prediction question your data might answer.'],
      ['Mean, median, variance, and distributions', 'Learn what common summaries say about a dataset.', 'moderate', 'Calculate and interpret summary statistics for one column.'],
      ['Train, validation, and test splits', 'Understand why evaluation data must be held apart from training data.', 'critical', 'Split a dataset and describe the purpose of each part.'],
      ['StatQuest statistics videos', 'Watch focused explanations of statistics topics you find difficult.', 'easy', 'Explain one statistics idea in your own words with an example.'],
      ['Start Intro to Machine Learning', 'Learn features, labels, decision trees, and a basic prediction workflow.', 'moderate', 'Complete the first Kaggle exercise.'],
      ['Build your first prediction model', 'Train a simple model and record what it predicts well or poorly.', 'critical', 'Save a notebook with your model and a plain-language evaluation.'],
    ],
    quiz: 'ml',
  },
  {
    name: 'Core machine learning',
    resource: 'Kaggle + StatQuest',
    url: 'https://www.kaggle.com/learn/intermediate-machine-learning',
    days: [
      ['Regression and loss', 'Learn how regression predicts numbers and how loss measures errors.', 'moderate', 'Fit a regression model and inspect its prediction errors.'],
      ['Classification and decision trees', 'Learn how classifiers assign categories and how trees split data.', 'moderate', 'Train a simple classifier and inspect a few predictions.'],
      ['Accuracy, precision, recall, and F1', 'Choose evaluation measures that match the cost of different errors.', 'critical', 'Calculate and compare at least two classification metrics.'],
      ['Watch matching ML explanations', 'Use StatQuest to review algorithms or terms that remain unclear.', 'easy', 'Summarise one algorithm and one limitation in your notes.'],
      ['Overfitting and cross-validation', 'Recognise memorisation and use cross-validation to compare models.', 'critical', 'Compare a basic model with a more complex one using validation.'],
      ['Improve and evaluate a model', 'Improve your first project and explain its evaluation honestly.', 'critical', 'Write a short model card: purpose, data, metric, limitations.'],
    ],
    quiz: 'ml',
  },
  {
    name: 'Machine learning workflow',
    resource: 'Google Machine Learning Crash Course',
    url: 'https://developers.google.com/machine-learning/crash-course',
    days: [
      ['Start Google ML Crash Course', 'Review the course structure and its introduction to machine learning.', 'easy', 'Complete the introduction and note the terms you meet.'],
      ['Linear and logistic regression', 'Compare predicting numeric values with predicting probabilities.', 'moderate', 'Run a small regression or classification exercise.'],
      ['Gradient descent and loss', 'Understand how model parameters move toward lower error.', 'critical', 'Explain the role of loss and learning rate in your own words.'],
      ['Classification metrics and exercises', 'Practise thresholds, confusion matrices, precision, and recall.', 'critical', 'Complete a classification exercise and select a suitable metric.'],
      ['Features and scaling', 'Explore feature types, encoding, and numeric scaling.', 'moderate', 'Prepare features and compare a model before and after scaling.'],
      ['Finish an ML project', 'Complete a small end-to-end scikit-learn project and document results.', 'critical', 'Publish code, evaluation, and a clear project summary.'],
    ],
    quiz: 'ml',
  },
  {
    name: 'Neural networks with PyTorch',
    resource: 'PyTorch Learn the Basics',
    url: 'https://docs.pytorch.org/tutorials/beginner/basics/intro.html',
    days: [
      ['Neural network basics', 'Learn the roles of layers, weights, activations, and loss.', 'moderate', 'Draw or describe a simple network from input to output.'],
      ['PyTorch tensors and datasets', 'Work through tensors and the dataset loading workflow.', 'moderate', 'Load a small dataset and inspect tensor shapes.'],
      ['Build a neural network', 'Create a model with input, hidden, and output layers.', 'critical', 'Build the model from the PyTorch tutorial and explain its layers.'],
      ['Training, loss, and optimization', 'Follow model predictions through loss and an optimization step.', 'critical', 'Run training and observe how loss changes.'],
      ['Review neural networks with StatQuest', 'Reinforce intuitions about backpropagation and neural network learning.', 'easy', 'Explain how a model learns from its prediction error.'],
      ['Save and reload a model', 'Complete a PyTorch example and save a trained model for later use.', 'critical', 'Save, reload, and use the model to make a prediction.'],
    ],
    quiz: 'deep',
  },
  {
    name: 'NLP and language models',
    resource: 'Hugging Face LLM Course',
    url: 'https://huggingface.co/learn/llm-course',
    days: [
      ['What NLP and language models do', 'Explore language tasks and how language models generate text.', 'easy', 'List three tasks a language model can perform.'],
      ['Tokens, embeddings, and transformers', 'Learn how text becomes tokens and how transformer models process it.', 'critical', 'Trace a sentence from text to tokens to model output.'],
      ['Run a pretrained model', 'Use a pretrained model and inspect its inputs and output.', 'moderate', 'Run one pipeline task using a Hugging Face model.'],
      ['Try classification or summarisation', 'Use a pretrained model on a short text example.', 'moderate', 'Compare model output on two different inputs.'],
      ['Prompting and model limitations', 'Practise clear instructions and review hallucinations and bias.', 'critical', 'Record one failure and a prompt or design change to reduce it.'],
      ['Build a small LLM assistant', 'Create a narrow assistant and save realistic example interactions.', 'critical', 'Demonstrate a successful answer and a failure case.'],
    ],
    quiz: 'llm',
  },
  {
    name: 'Embeddings and retrieval',
    resource: 'DeepLearning.AI RAG courses',
    url: 'https://www.deeplearning.ai/courses/',
    days: [
      ['Choose a RAG course and define a question', 'Begin a course on retrieval augmented generation or LLM accuracy.', 'easy', 'Choose a focused question your assistant should answer.'],
      ['Embeddings and semantic search', 'Learn how embeddings represent text for similarity search.', 'critical', 'Find semantically similar passages with a small example.'],
      ['Build a small embedding search', 'Create a searchable collection of passages from a few documents.', 'moderate', 'Retrieve relevant text for several example questions.'],
      ['Chunk documents and retrieve passages', 'Break documents into useful pieces and retrieve the best matches.', 'critical', 'Try different chunk sizes and compare retrieved passages.'],
      ['Plan your capstone assistant', 'Define its users, sources, intended behaviour, and limits.', 'moderate', 'Write a one-page plan and collect sample source documents.'],
      ['First retrieval assistant', 'Build a first version that retrieves passages from your documents.', 'critical', 'Show the question, retrieved sources, and a useful answer.'],
    ],
    quiz: 'rag',
  },
  {
    name: 'RAG and answer quality',
    resource: 'DeepLearning.AI + hands-on experiments',
    url: 'https://www.deeplearning.ai/courses/',
    days: [
      ['Connect retrieval to an LLM', 'Pass retrieved passages into a language model as grounded context.', 'critical', 'Generate an answer using retrieved document context.'],
      ['Add source references', 'Show which retrieved passages support each answer.', 'critical', 'Return at least one clickable or clearly named source per answer.'],
      ['Create test questions', 'Make a small question set with expected source evidence.', 'moderate', 'Write five questions with notes about the right supporting evidence.'],
      ['Check retrieval and answer quality', 'Review whether the right source was found and used in the answer.', 'critical', 'Score your questions for retrieval and answer correctness.'],
      ['Improve chunking or search', 'Use your evaluation notes to improve retrieval behaviour.', 'critical', 'Change one retrieval setting and compare before and after.'],
      ['Make the assistant more reliable', 'Fix common issues and document remaining weaknesses.', 'critical', 'Publish a small evaluation table with examples and limitations.'],
    ],
    quiz: 'rag',
  },
  {
    name: 'Serve an AI app with FastAPI',
    resource: 'Official FastAPI tutorial',
    url: 'https://fastapi.tiangolo.com/tutorial/',
    days: [
      ['Start the FastAPI tutorial', 'Learn how an API exposes functions through web requests.', 'easy', 'Run the first-step example locally.'],
      ['Create a simple API endpoint', 'Build an endpoint that accepts input and returns a response.', 'moderate', 'Call your endpoint and inspect its JSON response.'],
      ['Connect your assistant to the API', 'Move the assistant workflow behind an API route.', 'critical', 'Send a question to your API and receive an answer.'],
      ['Return structured responses', 'Define predictable fields for answers, sources, and errors.', 'moderate', 'Return an answer and its source references as JSON.'],
      ['Input checks and error handling', 'Validate requests and give useful responses when something fails.', 'critical', 'Try invalid input and confirm the API responds clearly.'],
      ['Run locally and document setup', 'Make the local app easy to start and understand.', 'critical', 'Write project setup instructions and a small API example.'],
    ],
    quiz: 'api',
  },
  {
    name: 'Prepare to deploy',
    resource: 'Docker basics + your chosen hosting guide',
    url: 'https://docs.docker.com/get-started/',
    days: [
      ['Add a simple user interface', 'Create a basic way to ask questions and read sourced answers.', 'moderate', 'Try the complete question-to-answer flow in your interface.'],
      ['Learn Docker basics', 'Understand images and containers; follow a beginner quickstart.', 'moderate', 'Create a simple container for your application if feasible.'],
      ['Prepare a deployment', 'Choose a suitable host and identify its setup requirements.', 'critical', 'Write a checklist of what your app needs to run online.'],
      ['Logging and privacy review', 'Record useful errors and think carefully about document privacy.', 'critical', 'Remove sensitive sample data and confirm useful errors are visible.'],
      ['Test examples and fix issues', 'Run your question set through the app and repair clear defects.', 'critical', 'Re-run your examples and note the fixes made.'],
      ['Deploy or prepare a local demo', 'Deploy if suitable, or create a repeatable local demonstration.', 'critical', 'Share a demo or record exact steps to run it locally.'],
    ],
    quiz: 'deploy',
  },
  {
    name: 'Polish and publish the capstone',
    resource: 'Your project repository and demo',
    url: 'https://docs.github.com/en/repositories',
    days: [
      ['Review the complete user flow', 'Check document input, retrieval, answer, and source display end to end.', 'critical', 'Complete a full walkthrough and record any friction.'],
      ['Improve the README', 'Explain the purpose, setup, sample data, and known limits.', 'moderate', 'Ask someone unfamiliar with the project to follow your setup guide.'],
      ['Add sample questions and answers', 'Provide representative examples with their supporting sources.', 'moderate', 'Include examples of a good answer and a limitation.'],
      ['Record a demo', 'Capture a brief walkthrough or clear screenshots of your app.', 'easy', 'Create a concise demo that shows the main value.'],
      ['Review learning and next steps', 'List strengths, gaps, and the next technical skills to practise.', 'moderate', 'Write a focused next-month learning plan.'],
      ['Finalise and publish the capstone', 'Polish and publish your AI document assistant and project summary.', 'critical', 'Make the project easy to run, inspect, and understand.'],
    ],
    quiz: 'capstone',
  },
];

// One task-matched lesson for each of the six study sessions in every week.
const dailyResources = [
  [
    ['Set up Python and a notebook', 'https://umsi.py4e.com/lessons', 'PY4E: install Python and get started'],
    ['Variables and expressions', 'https://umsi.py4e.com/lessons/memory', 'PY4E: variables and expressions'],
    ['Functions and debugging', 'https://umsi.py4e.com/lessons/functions', 'PY4E: functions lesson'],
    ['Loops and strings', 'https://umsi.py4e.com/lessons/loops', 'PY4E: loops and iteration lesson'],
    ['Lists and dictionaries', 'https://umsi.py4e.com/lessons/dictionary', 'PY4E: dictionaries lesson'],
    ['Weekly Python build', 'https://www.py4e.com/lessons', 'PY4E: exercises and practice'],
  ],
  [
    ['Files and error handling', 'https://umsi.py4e.com/lessons/files', 'PY4E: reading files'],
    ['Modules and imports', 'https://docs.python.org/3/tutorial/modules.html', 'Python tutorial: modules and packages'],
    ['Git and GitHub basics', 'https://docs.github.com/en/get-started/start-your-journey/hello-world', 'GitHub: Hello World'],
    ['Review Python fundamentals', 'https://www.kaggle.com/learn/python', 'Kaggle Learn: Python practice'],
    ['Kaggle Python lessons', 'https://www.kaggle.com/learn/python/data-sets', 'Kaggle Learn: Python lessons and exercises'],
    ['Publish your first project', 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes', 'GitHub: writing a README'],
  ],
  [
    ['NumPy arrays', 'https://numpy.org/doc/stable/user/quickstart.html', 'NumPy: array quickstart'],
    ['Load and inspect a CSV', 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/02_read_write.html', 'pandas: read and write tabular data'],
    ['Select, filter, and sort', 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/03_subset_data.html', 'pandas: select and filter data'],
    ['Missing values and data types', 'https://pandas.pydata.org/docs/user_guide/missing_data.html', 'pandas: handle missing data'],
    ['Group and summarise data', 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html', 'pandas: calculate summaries and group data'],
    ['Dataset analysis project', 'https://www.kaggle.com/learn/pandas', 'Kaggle Learn: pandas exercises'],
  ],
  [
    ['Review and explore your dataset', 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html', 'pandas: explore and summarise a dataset'],
    ['Mean, median, variance, and distributions', 'https://developers.google.com/machine-learning/crash-course/numerical-data/first-steps', 'Google ML Crash Course: numerical data basics'],
    ['Train, validation, and test splits', 'https://scikit-learn.org/stable/modules/cross_validation.html', 'scikit-learn: validation and data splitting'],
    ['StatQuest statistics videos', 'https://www.youtube.com/@statquest', 'StatQuest: statistics video lessons'],
    ['Start Intro to Machine Learning', 'https://www.kaggle.com/learn/intro-to-machine-learning', 'Kaggle Learn: Intro to Machine Learning'],
    ['Build your first prediction model', 'https://scikit-learn.org/stable/getting_started.html', 'scikit-learn: fit, predict, and evaluate a model'],
  ],
  [
    ['Regression and loss', 'https://developers.google.com/machine-learning/crash-course/linear-regression', 'Google ML Crash Course: linear regression and loss'],
    ['Classification and decision trees', 'https://scikit-learn.org/stable/modules/tree.html', 'scikit-learn: decision trees'],
    ['Accuracy, precision, recall, and F1', 'https://scikit-learn.org/stable/modules/model_evaluation.html', 'scikit-learn: model evaluation metrics'],
    ['Watch matching ML explanations', 'https://www.youtube.com/@statquest', 'StatQuest: machine learning explanations'],
    ['Overfitting and cross-validation', 'https://scikit-learn.org/stable/modules/cross_validation.html', 'scikit-learn: cross-validation'],
    ['Improve and evaluate a model', 'https://scikit-learn.org/stable/getting_started.html', 'scikit-learn: end-to-end model workflow'],
  ],
  [
    ['Start Google ML Crash Course', 'https://developers.google.com/machine-learning/crash-course', 'Google: Machine Learning Crash Course'],
    ['Linear and logistic regression', 'https://developers.google.com/machine-learning/crash-course/logistic-regression/sigmoid-function', 'Google ML Crash Course: logistic regression'],
    ['Gradient descent and loss', 'https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent', 'Google ML Crash Course: gradient descent'],
    ['Classification metrics and exercises', 'https://developers.google.com/machine-learning/crash-course/classification', 'Google ML Crash Course: classification metrics'],
    ['Features and scaling', 'https://developers.google.com/machine-learning/crash-course/numerical-data', 'Google ML Crash Course: preparing numerical features'],
    ['Finish an ML project', 'https://scikit-learn.org/stable/getting_started.html', 'scikit-learn: build and assess a project model'],
  ],
  [
    ['Neural network basics', 'https://www.youtube.com/@statquest', 'StatQuest: neural network explanations'],
    ['PyTorch tensors and datasets', 'https://docs.pytorch.org/tutorials/beginner/basics/tensorqs_tutorial.html', 'PyTorch: tensors'],
    ['Build a neural network', 'https://docs.pytorch.org/tutorials/beginner/basics/buildmodel_tutorial.html', 'PyTorch: build a neural network'],
    ['Training, loss, and optimization', 'https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html', 'PyTorch: optimize model parameters'],
    ['Review neural networks with StatQuest', 'https://www.youtube.com/@statquest', 'StatQuest: neural networks and deep learning'],
    ['Save and reload a model', 'https://docs.pytorch.org/tutorials/beginner/basics/saveloadrun_tutorial.html', 'PyTorch: save, load, and use a model'],
  ],
  [
    ['What NLP and language models do', 'https://huggingface.co/learn/llm-course/chapter1/1', 'Hugging Face: introduction to LLMs'],
    ['Tokens, embeddings, and transformers', 'https://huggingface.co/learn/llm-course/chapter1/4', 'Hugging Face: how transformers work'],
    ['Run a pretrained model', 'https://huggingface.co/learn/llm-course/chapter1/5', 'Hugging Face: use Transformers for tasks'],
    ['Try classification or summarisation', 'https://huggingface.co/learn/llm-course/chapter1/5', 'Hugging Face: pretrained model pipelines'],
    ['Prompting and model limitations', 'https://huggingface.co/learn/llm-course/chapter1/10', 'Hugging Face: LLM summary and limitations'],
    ['Build a small LLM assistant', 'https://huggingface.co/learn/llm-course', 'Hugging Face: practical LLM course'],
  ],
  [
    ['Choose a RAG course and define a question', 'https://www.deeplearning.ai/courses/langchain-chat-with-your-data', 'DeepLearning.AI: chat with your data'],
    ['Embeddings and semantic search', 'https://huggingface.co/learn/llm-course/chapter5/6', 'Hugging Face: semantic search with FAISS'],
    ['Build a small embedding search', 'https://huggingface.co/learn/llm-course/chapter5/6', 'Hugging Face: build a semantic search example'],
    ['Chunk documents and retrieve passages', 'https://www.deeplearning.ai/courses/retrieval-augmented-generation', 'DeepLearning.AI: RAG, chunking, and retrieval'],
    ['Plan your capstone assistant', 'https://www.deeplearning.ai/courses/langchain-chat-with-your-data', 'DeepLearning.AI: plan a document chatbot'],
    ['First retrieval assistant', 'https://www.deeplearning.ai/courses/langchain-chat-with-your-data', 'DeepLearning.AI: build a chatbot over documents'],
  ],
  [
    ['Connect retrieval to an LLM', 'https://python.langchain.com/docs/tutorials/rag/', 'LangChain: build a RAG application'],
    ['Add source references', 'https://python.langchain.com/docs/tutorials/rag/', 'LangChain: return retrieved document sources'],
    ['Create test questions', 'https://www.deeplearning.ai/courses/building-evaluating-advanced-rag', 'DeepLearning.AI: RAG evaluation practices'],
    ['Check retrieval and answer quality', 'https://www.deeplearning.ai/courses/building-evaluating-advanced-rag', 'DeepLearning.AI: evaluate answer quality'],
    ['Improve chunking or search', 'https://www.deeplearning.ai/courses/advanced-retrieval-for-ai', 'DeepLearning.AI: improve retrieval relevance'],
    ['Make the assistant more reliable', 'https://www.deeplearning.ai/courses/retrieval-augmented-generation', 'DeepLearning.AI: reliable RAG systems'],
  ],
  [
    ['Start the FastAPI tutorial', 'https://fastapi.tiangolo.com/tutorial/first-steps/', 'FastAPI: first steps'],
    ['Create a simple API endpoint', 'https://fastapi.tiangolo.com/tutorial/first-steps/', 'FastAPI: create an endpoint'],
    ['Connect your assistant to the API', 'https://fastapi.tiangolo.com/tutorial/first-steps/', 'FastAPI: connect a Python function to a route'],
    ['Return structured responses', 'https://fastapi.tiangolo.com/tutorial/response-model/', 'FastAPI: response models'],
    ['Input checks and error handling', 'https://fastapi.tiangolo.com/tutorial/handling-errors/', 'FastAPI: handle errors and invalid input'],
    ['Run locally and document setup', 'https://fastapi.tiangolo.com/tutorial/', 'FastAPI: complete step-by-step tutorial'],
  ],
  [
    ['Add a simple user interface', 'https://docs.streamlit.io/get-started/fundamentals/main-concepts', 'Streamlit: build a simple interface'],
    ['Learn Docker basics', 'https://docs.docker.com/get-started/introduction/', 'Docker: build and run a container'],
    ['Prepare a deployment', 'https://fastapi.tiangolo.com/deployment/', 'FastAPI: deployment concepts'],
    ['Logging and privacy review', 'https://owasp.org/www-project-top-10-for-large-language-model-applications/', 'OWASP: LLM application security risks'],
    ['Test examples and fix issues', 'https://www.deeplearning.ai/courses/building-evaluating-advanced-rag', 'DeepLearning.AI: evaluate and improve RAG'],
    ['Deploy or prepare a local demo', 'https://docs.docker.com/get-started/introduction/', 'Docker: package and run your app'],
  ],
  [
    ['Review the complete user flow', 'https://www.deeplearning.ai/courses/building-evaluating-advanced-rag', 'DeepLearning.AI: review RAG quality'],
    ['Improve the README', 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes', 'GitHub: write a project README'],
    ['Add sample questions and answers', 'https://www.deeplearning.ai/courses/retrieval-augmented-generation', 'DeepLearning.AI: RAG examples and evaluation'],
    ['Record a demo', 'https://docs.github.com/en/repositories', 'GitHub: share your project repository'],
    ['Review learning and next steps', 'https://www.deeplearning.ai/courses/', 'DeepLearning.AI: explore next learning topics'],
    ['Finalise and publish the capstone', 'https://docs.github.com/en/repositories', 'GitHub: publish your capstone project'],
  ],
];

const pythonCourses = [
  {
    name: 'Python foundations', quiz: 'python', days: [
      ['Set up Python and a notebook', 'Install Python or open Google Colab and run your first cell.', 'easy', 'Write and save a short Python script.'],
      ['Variables, values, and input', 'Work with strings, numbers, conversions, and user input.', 'moderate', 'Build a unit converter that validates user input.'],
      ['Expressions and conditionals', 'Use operators and if/elif/else to make decisions.', 'moderate', 'Create a simple quiz that scores answers.'],
      ['Loops and repetition', 'Use for and while loops to repeat work safely.', 'moderate', 'Print a multiplication table and handle a quit option.'],
      ['Strings and text processing', 'Slice strings and use common string methods.', 'moderate', 'Count words and character frequencies in a paragraph.'],
      ['Week 1 Python mini build', 'Combine input, conditions, loops, and strings.', 'critical', 'Finish and explain a command-line number guessing game.'],
    ]},
  {
    name: 'Python collections', quiz: 'python', days: [
      ['Lists and indexing', 'Create, access, update, and slice lists.', 'moderate', 'Build a small to-do list in memory.'],
      ['Dictionaries and records', 'Store related values under descriptive keys.', 'moderate', 'Represent and update a set of learner records.'],
      ['Tuples and sets', 'Choose immutable sequences and unique-value collections.', 'easy', 'Find shared and unique items between two lists.'],
      ['Looping through collections', 'Use enumerate, zip, and dictionary iteration.', 'moderate', 'Summarise a small set of sales records.'],
      ['Comprehensions and sorting', 'Create collections clearly and sort by useful keys.', 'moderate', 'Filter and rank a list of practice results.'],
      ['Week 2 collection build', 'Combine lists and dictionaries for structured data.', 'critical', 'Create a command-line contact book with add, find, and list actions.'],
    ]},
  {
    name: 'Functions, modules, and testing', quiz: 'python', days: [
      ['Define and call functions', 'Use parameters, return values, and small focused functions.', 'moderate', 'Refactor a script into reusable functions.'],
      ['Scope and default arguments', 'Understand local variables and safe function defaults.', 'moderate', 'Write reusable functions for validating form-like input.'],
      ['Modules and imports', 'Split code into files and import standard-library tools.', 'easy', 'Organise a small program into modules.'],
      ['Errors and exceptions', 'Read tracebacks and handle expected failures.', 'moderate', 'Make a file-reading script fail with helpful messages.'],
      ['Debugging and tests', 'Use print/debugger techniques and write basic unit tests.', 'critical', 'Test normal, boundary, and invalid inputs for a function.'],
      ['Week 3 tested package', 'Package related functions and document their behaviour.', 'critical', 'Build a tested calculator module with a clear README.'],
    ]},
  {
    name: 'Files and useful Python libraries', quiz: 'python', days: [
      ['Read and write text files', 'Use context managers to work safely with files.', 'moderate', 'Read a text file and report useful statistics.'],
      ['CSV and JSON data', 'Load and save structured data in common formats.', 'moderate', 'Convert a small CSV into a clean JSON file.'],
      ['Paths and the standard library', 'Use pathlib, datetime, and other common modules.', 'easy', 'Write a folder report with file names and sizes.'],
      ['Virtual environments and pip', 'Create an isolated project environment and install packages.', 'critical', 'Set up a project with a requirements file.'],
      ['NumPy and pandas introduction', 'Inspect arrays and tabular data with popular Python libraries.', 'moderate', 'Load a small dataset and answer three questions.'],
      ['Week 4 data report', 'Clean and summarise a dataset with Python.', 'critical', 'Publish a notebook or script with findings and setup steps.'],
    ]},
  {
    name: 'Object-oriented Python and clean code', quiz: 'python', days: [
      ['Classes and objects', 'Model a simple concept with attributes and methods.', 'moderate', 'Create a Book or Task class and instantiate examples.'],
      ['Initialisation and methods', 'Use __init__ and instance methods to manage state.', 'moderate', 'Build a small class that validates its data.'],
      ['Composition and reuse', 'Combine small objects instead of building deep hierarchies.', 'moderate', 'Model a library containing books and borrowers.'],
      ['Type hints and documentation', 'Add readable annotations and useful docstrings.', 'easy', 'Document and type a small module.'],
      ['Code quality and review', 'Use formatting, linting, and clear naming.', 'moderate', 'Refactor one earlier exercise for readability.'],
      ['Week 5 application build', 'Combine functions, classes, files, and tests.', 'critical', 'Build a tested command-line expense tracker.'],
    ]},
  {
    name: 'Python portfolio project', quiz: 'python', days: [
      ['Choose a project and plan the data', 'Define a small useful Python application and its inputs.', 'moderate', 'Write a brief project scope and example user stories.'],
      ['Build the core workflow', 'Implement the main behaviour using small functions or classes.', 'critical', 'Complete the first usable end-to-end workflow.'],
      ['Save and reload data', 'Persist project data as JSON or CSV.', 'moderate', 'Add save, load, and invalid-file handling.'],
      ['Test and handle edge cases', 'Check the main behaviours and expected errors.', 'critical', 'Add automated tests for core and failure paths.'],
      ['Document and polish', 'Write setup steps, examples, and known limitations.', 'moderate', 'Prepare a clear README with a sample run.'],
      ['Present the finished project', 'Review code, run it from a clean environment, and share it.', 'critical', 'Publish the project and record a short walkthrough.'],
    ]},
];

const pythonResources = [
  ['https://www.py4e.com/lessons', 'Python for Everybody: setup and basics'],
  ['https://docs.python.org/3/tutorial/introduction.html', 'Python tutorial: numbers, text, and lists'],
  ['https://docs.python.org/3/tutorial/controlflow.html', 'Python tutorial: conditions and loops'],
  ['https://www.py4e.com/lessons', 'Python for Everybody: practice exercises'],
  ['https://docs.python.org/3/tutorial/datastructures.html', 'Python tutorial: data structures'],
  ['https://www.py4e.com/lessons', 'PY4E: examples and practice'],
];

const pythonResourceWeeks = pythonCourses.map((course) => course.days.map((_, index) => {
  const resource = pythonResources[index];
  return [`${course.name}: ${course.days[index][0]}`, resource[0], resource[1]];
}));

const reactCourses = [
  { name: 'React foundations', quiz: 'react', days: [
    ['Create a React project', 'Set up a project and identify its entry point and component tree.', 'moderate', 'Run a starter app and explain how the page is rendered.'],
    ['JSX and components', 'Write JSX and split a page into small reusable function components.', 'moderate', 'Build a page from Header, Main, and Footer components.'],
    ['Props and reusable UI', 'Pass data into components with props and render repeated content.', 'moderate', 'Create a reusable card that displays different data.'],
    ['Events and interactive state', 'Handle user events and update a component with useState.', 'critical', 'Build a counter with increment, decrement, and reset actions.'],
    ['Conditional and list rendering', 'Render lists with stable keys and show conditional UI.', 'moderate', 'Build a filterable list with an empty state.'],
    ['Week 1 React mini build', 'Combine components, props, events, and state.', 'critical', 'Build a small interactive task list.'],
  ]},
  { name: 'React forms and effects', quiz: 'react', days: [
    ['Controlled form inputs', 'Connect input values to React state and display validation.', 'moderate', 'Create a form with required fields and helpful error messages.'],
    ['State updates and derived values', 'Update objects and arrays immutably and derive values from state.', 'critical', 'Add, edit, and count items without storing duplicate totals.'],
    ['Effects and external data', 'Use useEffect for side effects and understand its dependencies.', 'critical', 'Load sample data and show loading, error, and success states.'],
    ['Reusable hooks', 'Extract repeated stateful behavior into a custom hook.', 'moderate', 'Create and use a small local-storage hook.'],
    ['Component composition', 'Share layout and behavior through composition and children.', 'moderate', 'Build a reusable modal or panel component.'],
    ['Week 2 data-driven app', 'Combine a form, list, filters, and saved state.', 'critical', 'Build a personal reading list that survives a refresh.'],
  ]},
  { name: 'React routing and quality', quiz: 'react', days: [
    ['Page structure and routing', 'Organise an app into pages and navigate between them.', 'moderate', 'Create Home, About, and Details screens.'],
    ['Shared state and context', 'Share app-level state only when multiple areas need it.', 'moderate', 'Use context for a small theme or user preference.'],
    ['Accessibility in React', 'Label controls, support keyboard use, and communicate status changes.', 'critical', 'Improve an existing form for keyboard and screen-reader use.'],
    ['Testing components', 'Test visible behavior and user interactions with a component testing tool.', 'critical', 'Write tests for a form validation and submit flow.'],
    ['Performance and debugging', 'Use React DevTools and avoid unnecessary state or premature optimisation.', 'easy', 'Find and fix one rendering or state bug.'],
    ['Week 3 multi-page build', 'Connect pages, reusable UI, and tested interactions.', 'critical', 'Build a small searchable catalogue with detail pages.'],
  ]},
  { name: 'React portfolio project', quiz: 'react', days: [
    ['Plan the project and components', 'Define a small useful application, page structure, and data model.', 'moderate', 'Write project scope and sketch the main components.'],
    ['Build the primary workflow', 'Implement the core page and user interactions.', 'critical', 'Finish the main workflow from start to completion.'],
    ['Add routing and persistence', 'Connect views and save suitable user data.', 'moderate', 'Add navigation and persistence with clear empty states.'],
    ['Add responsive styling', 'Make layouts usable across narrow and wide screens.', 'moderate', 'Check and improve the app at mobile and desktop widths.'],
    ['Test and document', 'Cover essential interactions and write setup instructions.', 'critical', 'Add key UI tests and a useful README.'],
    ['Publish and present', 'Review the finished app, publish it, and describe tradeoffs.', 'critical', 'Share the project with a short walkthrough and known limitations.'],
  ]},
];

const typescriptCourses = [
  { name: 'TypeScript foundations', quiz: 'typescript', days: [
    ['Set up TypeScript', 'Run TypeScript in a small project and understand the compile step.', 'moderate', 'Compile and run a typed program.'],
    ['Primitive types and inference', 'Use string, number, boolean, and inferred types.', 'easy', 'Add types to a small set of variables and functions.'],
    ['Arrays, tuples, and objects', 'Describe structured values with arrays, tuples, and object types.', 'moderate', 'Model a small collection of products.'],
    ['Function parameters and returns', 'Type function inputs, outputs, and optional parameters.', 'moderate', 'Write typed helpers for formatting and validation.'],
    ['Union and literal types', 'Represent values that can take a small set of valid forms.', 'moderate', 'Model loading, success, and error states as a union.'],
    ['Week 1 typed mini build', 'Combine basic types and functions in one small program.', 'critical', 'Build a typed command-line score tracker.'],
  ]},
  { name: 'Type modeling', quiz: 'typescript', days: [
    ['Type aliases and interfaces', 'Name object shapes and choose clear ways to model data.', 'moderate', 'Define types for a small task management domain.'],
    ['Narrowing and type guards', 'Use checks and control flow to safely narrow union types.', 'critical', 'Handle several input shapes without unsafe casts.'],
    ['Generics', 'Write reusable functions and types that preserve input relationships.', 'moderate', 'Create a typed identity helper and reusable result type.'],
    ['Utility types', 'Transform existing types with Partial, Pick, and related utilities.', 'easy', 'Create a form-edit type from an existing model.'],
    ['Enums and alternatives', 'Represent fixed choices with unions and understand enum tradeoffs.', 'moderate', 'Model a workflow status with a safe union type.'],
    ['Week 2 data model build', 'Combine interfaces, unions, and generics.', 'critical', 'Build typed helpers for storing and searching records.'],
  ]},
  { name: 'TypeScript in applications', quiz: 'typescript', days: [
    ['Modules and project configuration', 'Organise files and understand useful compiler options.', 'moderate', 'Split a small project into typed modules.'],
    ['Typing asynchronous code', 'Type promises and handle errors from asynchronous work.', 'critical', 'Write a typed function that loads and validates JSON.'],
    ['DOM and event types', 'Use TypeScript to type browser elements and event handlers.', 'moderate', 'Build a small browser interaction without broad any types.'],
    ['Typing API data', 'Treat external data as unknown and validate it before use.', 'critical', 'Validate an API response before using its fields.'],
    ['TypeScript and React basics', 'Type component props, state, and event handlers.', 'moderate', 'Build a typed reusable React form control.'],
    ['Week 3 typed UI build', 'Connect typed data, form state, and asynchronous loading.', 'critical', 'Build a typed search interface with loading and error states.'],
  ]},
  { name: 'TypeScript portfolio project', quiz: 'typescript', days: [
    ['Plan a typed application', 'Choose a small project and describe its core data types.', 'moderate', 'Write project scope and sketch the main types.'],
    ['Implement core domain logic', 'Build the main workflow with explicit types and safe narrowing.', 'critical', 'Finish the key workflow with no avoidable any types.'],
    ['Connect UI and external data', 'Add a typed UI and validate data at its boundaries.', 'critical', 'Connect the app to saved or fetched data safely.'],
    ['Test behavior and type boundaries', 'Test important outcomes and malformed external values.', 'critical', 'Add tests for key workflows and invalid data.'],
    ['Review compiler settings and docs', 'Review strict settings and document setup and design choices.', 'moderate', 'Run a production build and prepare a useful README.'],
    ['Publish and present', 'Share the project and explain where static types help.', 'critical', 'Publish the project with a short walkthrough and limitations.'],
  ]},
];

const cyberSecurityCourses = [
  { name: 'Security foundations and personal safety', quiz: 'cybersecurity', days: [
    ['Security mindset and risk', 'Learn common security goals: confidentiality, integrity, availability, and practical risk.', 'moderate', 'Describe a simple digital risk, its likelihood, impact, and one reasonable mitigation.'],
    ['Passwords and password managers', 'Use unique passwords, a reputable password manager, and multifactor authentication.', 'critical', 'Create a personal account-security checklist without sharing any credentials.'],
    ['Phishing and social engineering', 'Recognise suspicious links, urgency, impersonation, and unexpected requests.', 'critical', 'Review sample messages and explain the warning signs and safe response.'],
    ['Software updates and device basics', 'Understand why supported software, updates, screen locks, and backups reduce risk.', 'moderate', 'Make an update and backup checklist for a personal device.'],
    ['Privacy and safe browsing', 'Limit unnecessary data sharing and check site and download sources.', 'moderate', 'Audit browser permissions and list two privacy improvements.'],
    ['Week 1 personal security plan', 'Combine account, device, phishing, and privacy practices.', 'critical', 'Write a practical personal security plan with prioritized actions.'],
  ]},
  { name: 'Networks and web security basics', quiz: 'cybersecurity', days: [
    ['How networks communicate', 'Learn IP addresses, DNS, ports, routers, and what a firewall does.', 'moderate', 'Sketch a safe high-level diagram of a home network and label key parts.'],
    ['HTTP, HTTPS, and TLS', 'Understand web requests and how TLS protects data in transit.', 'moderate', 'Explain what the browser lock indicator does and does not guarantee.'],
    ['Web application security concepts', 'Explore authentication, authorization, input handling, and common web risks.', 'critical', 'Map a login flow and identify where authorization checks belong.'],
    ['OWASP Top 10 overview', 'Study common web application risk categories using defensive examples.', 'critical', 'Select three risks and describe a basic mitigation for each.'],
    ['Secure configuration and secrets', 'Avoid exposing credentials, use least privilege, and review default settings.', 'critical', 'Inspect a sample project for accidentally exposed secrets and risky defaults.'],
    ['Week 2 defensive web review', 'Use a checklist to review a deliberately safe example application.', 'critical', 'Write a short findings report with impact and remediation for each issue.'],
  ]},
  { name: 'Threats, defenses, and incident response', quiz: 'cybersecurity', days: [
    ['Malware and common attack paths', 'Understand malware delivery and prevention at a conceptual level.', 'moderate', 'Create a simple threat-and-defense diagram for a personal laptop.'],
    ['Backups and recovery', 'Use the 3-2-1 backup idea and test restore steps.', 'critical', 'Document a backup plan and a safe restore test using sample files.'],
    ['Logging and security monitoring', 'Learn what useful logs record and how alerts support investigation.', 'moderate', 'Identify useful events to log for a sample sign-in workflow.'],
    ['Incident response basics', 'Prepare, identify, contain, recover, and learn from a security incident.', 'critical', 'Write a first-response checklist for a compromised personal account.'],
    ['Security policies and least privilege', 'Reduce unnecessary access and establish safe working practices.', 'moderate', 'Create a role-and-access table for a fictional small team.'],
    ['Week 3 incident tabletop', 'Walk through a fictional account compromise and recovery scenario.', 'critical', 'Complete a tabletop report with timeline, actions, and lessons learned.'],
  ]},
  { name: 'Safe labs and cybersecurity capstone', quiz: 'cybersecurity', days: [
    ['Legal and ethical boundaries', 'Learn authorization, scope, responsible disclosure, and safe learning environments.', 'critical', 'Write rules that keep all practice authorized, isolated, and non-invasive.'],
    ['Use a purpose-built learning lab', 'Explore beginner material from a legal, intentionally designed training platform.', 'moderate', 'Complete an introductory defensive lab and summarize the learning objective.'],
    ['Build a security checklist', 'Apply foundational security controls to a fictional small web application.', 'critical', 'Create a prioritized checklist covering accounts, data, updates, and backups.'],
    ['Review a safe sample scenario', 'Practice identifying risks and recommending defensive fixes from a prepared scenario.', 'critical', 'Write a concise risk register with owners and mitigations.'],
    ['Document findings responsibly', 'Write clear, reproducible observations and practical remediation steps.', 'moderate', 'Prepare a non-sensitive security review with scope and limitations.'],
    ['Present the security fundamentals capstone', 'Present the defensive checklist and an incident-response improvement plan.', 'critical', 'Publish a sanitized portfolio report using only fictional examples and authorized lab work.'],
  ]},
];

const cSharpCourses = [
  { name: 'C# foundations', quiz: 'csharp', days: [
    ['Set up .NET and run a C# program', 'Install the .NET SDK, create a console app, and run it.', 'moderate', 'Create and run a small console application from the terminal.'],
    ['Variables and built-in types', 'Use strings, numbers, booleans, and type inference with var.', 'easy', 'Write a typed profile summary using interpolated strings.'],
    ['Operators and expressions', 'Calculate values and compare data with common operators.', 'moderate', 'Build a unit converter that reports clear results.'],
    ['Conditions and switch expressions', 'Choose program behavior with if, else, and switch.', 'moderate', 'Create a menu that responds to several user choices.'],
    ['Loops and input', 'Repeat work with for, foreach, and while; read console input.', 'moderate', 'Build a number guessing game with input validation.'],
    ['Week 1 console project', 'Combine variables, conditions, loops, and user input.', 'critical', 'Finish a small interactive console quiz and explain its control flow.'],
  ]},
  { name: 'Methods and collections', quiz: 'csharp', days: [
    ['Methods and parameters', 'Create reusable methods with parameters and return values.', 'moderate', 'Refactor repeated code into small named methods.'],
    ['Arrays and List<T>', 'Store ordered items and add, remove, and find values.', 'moderate', 'Build an in-memory shopping list.'],
    ['Dictionaries and sets', 'Store values by key and work with unique items.', 'moderate', 'Create a word counter using a dictionary.'],
    ['Classes and objects', 'Define a simple class and create objects from it.', 'moderate', 'Model a Book with a title, author, and display method.'],
    ['Properties and constructors', 'Encapsulate data using properties and initialize objects.', 'critical', 'Create a class that validates its initial values.'],
    ['Week 2 object-oriented build', 'Combine methods, collections, and a few simple classes.', 'critical', 'Build a console-based contact manager.'],
  ]},
  { name: 'Modern C# and application structure', quiz: 'csharp', days: [
    ['Interfaces and composition', 'Define contracts and combine small collaborating classes.', 'moderate', 'Use an interface to separate a service from its caller.'],
    ['Inheritance and polymorphism', 'Understand base classes and choose composition when suitable.', 'moderate', 'Model two related types and compare inheritance with composition.'],
    ['Exceptions and debugging', 'Read exceptions, handle expected errors, and use the debugger.', 'critical', 'Add clear validation and debug a deliberately introduced issue.'],
    ['LINQ fundamentals', 'Filter, project, sort, and summarize collections with LINQ.', 'moderate', 'Summarise a collection of sample orders with LINQ.'],
    ['Files and JSON', 'Read and write files and serialize simple data as JSON.', 'moderate', 'Save and reload a small collection of records.'],
    ['Week 3 tested app', 'Combine a small model, file storage, and tested behavior.', 'critical', 'Build a tested expense tracker that saves data locally.'],
  ]},
  { name: 'C# portfolio project', quiz: 'csharp', days: [
    ['Plan a useful console or web app', 'Choose a project, define its users, and sketch the main workflow.', 'moderate', 'Write a short scope and list the main domain types.'],
    ['Build the core workflow', 'Implement the primary feature using clear methods and types.', 'critical', 'Complete one end-to-end user workflow.'],
    ['Add persistence and validation', 'Save suitable data and handle invalid input or missing files.', 'critical', 'Add persistence and helpful validation messages.'],
    ['Add tests', 'Test important behavior and likely edge cases.', 'critical', 'Write unit tests for the key domain logic.'],
    ['Polish and document', 'Improve naming and project structure, then document setup.', 'moderate', 'Run from a clean checkout and write a useful README.'],
    ['Publish and present', 'Share the project and describe what you learned and would improve.', 'critical', 'Publish a C# project with a short demo and known limitations.'],
  ]},
];

const frontendResources = {
  react: [
    ['https://react.dev/learn', 'React: Quick Start and components'],
    ['https://react.dev/learn/responding-to-events', 'React: responding to events'],
    ['https://react.dev/learn/you-might-not-need-an-effect', 'React: effects and state'],
    ['https://react.dev/learn', 'React: build and share an application'],
  ],
  typescript: [
    ['https://www.typescriptlang.org/docs/handbook/intro.html', 'TypeScript Handbook: basics'],
    ['https://www.typescriptlang.org/docs/handbook/2/everyday-types.html', 'TypeScript Handbook: everyday types'],
    ['https://www.typescriptlang.org/docs/handbook/2/narrowing.html', 'TypeScript Handbook: narrowing and generics'],
    ['https://www.typescriptlang.org/docs/handbook/react.html', 'TypeScript: React and TypeScript guide'],
  ],
  cybersecurity: [
    ['https://www.cisa.gov/secure-our-world', 'CISA: Secure Our World'],
    ['https://owasp.org/www-project-top-ten/', 'OWASP: Top 10 web application risks'],
    ['https://www.nist.gov/cyberframework', 'NIST: Cybersecurity Framework'],
    ['https://tryhackme.com/path/outline/presecurity', 'TryHackMe: Pre Security learning path'],
  ],
  csharp: [
    ['https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview', 'Microsoft Learn: Tour of C#'],
    ['https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/', 'Microsoft Learn: C# fundamentals'],
    ['https://learn.microsoft.com/en-us/dotnet/csharp/linq/', 'Microsoft Learn: LINQ in C#'],
    ['https://dotnet.microsoft.com/en-us/learn/csharp', '.NET: Learn C#'],
  ],
};

// Supplementary references to the user's EPUB. Use its chapter/section locations
// instead of a public URL; the learner must have the EPUB available locally.
const cSharpBookSections = [
  { week: 0, title: 'C# foundations: types, variables, and operators', section: 'Chapter 1, pp. 13–18', lesson: 'A variable gives a name to a value, and its type determines which values and operations are valid. C# has value types such as int, double, and bool, plus reference types such as string and arrays. Use clear types and names so intent is visible; use var when the assigned expression makes the type obvious. Operators combine or compare values, while string interpolation builds readable output. Try changing input values and predict results before running the code.', snippet: 'int age = 30;\nstring name = "Alice";\nConsole.WriteLine($"{name} is {age} years old.");', snippetSource: 'The first two declarations are a short excerpt from Chapter 1; the interpolated output line is an original addition.' },
  { week: 0, title: 'C# control flow: conditions, switch, and loops', section: 'Chapter 1, pp. 19–24', lesson: 'Control flow decides which code runs and how often. Use if/else for branching, switch when one value selects among several cases, and loops to repeat work. A for loop is useful when you know the iteration count; foreach visits each item in a collection; while repeats as long as a condition is true. Check loop boundaries and update conditions carefully to avoid skipped work or infinite loops. Practice by writing a menu that validates input and repeats until the user chooses to exit.', snippet: 'for (int number = 1; number <= 3; number++)\n{\n    Console.WriteLine(number);\n}' },
  { week: 1, title: 'Object-oriented C#: classes, collections, and LINQ', section: 'Chapter 1, pp. 25–37', lesson: 'A class defines a type that groups related data and behavior; an object is one instance of that type. Properties expose state, and constructors establish valid initial values. Collections such as List<T> hold ordered items, while Dictionary<TKey,TValue> finds values by key. LINQ adds readable filtering, projection, sorting, and aggregation over collections. Build a small model, store several objects in a list, and query it; prefer composition for combining responsibilities and use inheritance only for a genuine “is-a” relationship.', snippet: 'var affordable = products\n    .Where(product => product.Price < 1000)\n    .OrderByDescending(product => product.Price);' },
  { week: 2, title: 'ASP.NET Core project concepts: models, CRUD, and validation', section: 'Chapter 3, pp. 61–76', lesson: 'In a web app, a model describes the data your application works with. CRUD means create, read, update, and delete—the basic operations for managing records. Keep input validation at the application boundary, return clear errors for invalid data, and ensure each operation checks that the target record exists. The book’s project name and niche-specific passages are placeholders, so adapt them: use your C# expense tracker or another small domain. Its ASP.NET Core 3 examples are framework-specific; use current Microsoft Learn documentation for commands and APIs.', snippet: '[HttpGet("{id:int}")]\npublic ActionResult<Item> Get(int id)\n{\n    var item = items.FirstOrDefault(x => x.Id == id);\n    return item is null ? NotFound() : Ok(item);\n}' },
  { week: 2, title: 'Clean architecture: SOLID and separation of concerns', section: 'Chapter 7, pp. 176–192', lesson: 'SOLID is a set of design guidelines for keeping object-oriented code easier to change. Start with single responsibility: give a class one clear job. Depend on abstractions when it helps separate business rules from details such as file storage. Layered designs often separate domain logic, application workflows, and infrastructure, but avoid creating layers that add no value. Refactor the expense tracker so parsing input, calculating totals, and saving data are distinct responsibilities, then explain which change becomes easier.', snippet: 'public interface IExpenseStore\n{\n    Task SaveAsync(Expense expense);\n}\n\npublic sealed class ExpenseService(IExpenseStore store)\n{\n    public Task AddAsync(Expense expense) => store.SaveAsync(expense);\n}' },
  { week: 3, title: 'Portfolio project: plan, implement, and test', section: 'Chapter 6, pp. 146–168', lesson: 'Treat the project chapter as a planning checklist because its niche, goal, and feature names are template placeholders. Write a concrete problem statement, identify the user and main workflow, then split the workflow into small tasks. Implement a minimal end-to-end version before adding optional features. Test domain behavior and edge cases, and document how to run the project. For an ASP.NET Core web API stretch goal, define an endpoint, validate inputs, return suitable status codes, and use current documentation for setup and framework details.', snippet: '[Fact]\npublic void Total_AddsAllExpenseAmounts()\n{\n    var expenses = new[] { new Expense(10m), new Expense(5m) };\n    Assert.Equal(15m, ExpenseSummary.Total(expenses));\n}' },
  { week: 3, title: 'Web application security and performance fundamentals', section: 'Chapter 8, pp. 193–215', lesson: 'Validate untrusted input on the server, apply authorization checks to protected actions, avoid exposing secrets, and handle errors without returning sensitive internals. For web work, learn common risks such as injection and broken access control from current OWASP guidance. Performance work should start with measurement: inspect slow operations before adding caching, because cached data can become stale and adds complexity. The book discusses ASP.NET Core 3, so treat its framework examples as concepts and check current Microsoft documentation before copying implementation details.', snippet: '[Authorize]\n[HttpDelete("{id:int}")]\npublic IActionResult Delete(int id)\n{\n    // Check ownership or role authorization before deleting.\n    return NoContent();\n}' },
];

const courseVideos = {
  'ai-engineer': { url: 'https://www.youtube.com/watch?v=i_LwzRVP7bg', title: 'Machine Learning for Everybody · Full Course' },
  python: { url: 'https://www.youtube.com/watch?v=rfscVS0vtbw', title: 'Learn Python · Full Course for Beginners' },
  react: { url: 'https://www.youtube.com/watch?v=x4rFhThSX04', title: 'Learn React JS · Beginner Tutorial and Projects' },
  typescript: { url: 'https://www.youtube.com/watch?v=SpwzRDUQ1GI', title: 'Learn TypeScript · Full Course for Beginners' },
  cybersecurity: { url: 'https://www.youtube.com/watch?v=9HOpanT0GRs', title: 'Harvard CS50 · Introduction to Cybersecurity' },
  csharp: { url: 'https://www.youtube.com/watch?v=Z5JS36NlJiU', title: 'C# for Beginners · Full Course' },
};

const frontendResourceWeeks = (courseGroups, courseId) => courseGroups.map((course, weekIndex) => course.days.map((_, dayIndex) => {
  const resource = frontendResources[courseId][Math.min(weekIndex, frontendResources[courseId].length - 1)];
  return [`${course.name}: ${course.days[dayIndex][0]}`, resource[0], resource[1]];
}));

const reactResourceWeeks = frontendResourceWeeks(reactCourses, 'react');
const typescriptResourceWeeks = frontendResourceWeeks(typescriptCourses, 'typescript');
const cybersecurityResourceWeeks = frontendResourceWeeks(cyberSecurityCourses, 'cybersecurity');
const cSharpResourceWeeks = frontendResourceWeeks(cSharpCourses, 'csharp');
cSharpResourceWeeks.forEach((weekResources, weekIndex) => {
  weekResources.forEach((resource, dayIndex) => {
    const bookSection = cSharpBookSections.find((item) => item.week === weekIndex && (weekIndex !== 0 || (dayIndex < 3 ? item.section.includes('13–18') : item.section.includes('19–24'))));
    if (bookSection) {
      resource.push(bookSection);
    }
  });
});

export const COURSE_LIST = [
  { id: 'ai-engineer', name: 'AI Engineer', title: 'AI Engineer foundation', description: 'A practical path from Python basics to a finished AI project.' },
  { id: 'python', name: 'Python', title: 'Python programming', description: 'Build practical Python skills with exercises, projects, and a portfolio app.' },
  { id: 'react', name: 'React', title: 'React development', description: 'Learn components, state, data, accessibility, testing, and build a React portfolio app.' },
  { id: 'typescript', name: 'TypeScript', title: 'TypeScript programming', description: 'Learn safe types, data modeling, async code, and build a typed application.' },
  { id: 'cybersecurity', name: 'Cybersecurity', title: 'Cybersecurity fundamentals', description: 'Build defensive security awareness, understand common risks, and practice safely in authorized learning environments.' },
  { id: 'csharp', name: 'C#', title: 'C# programming', description: 'Learn modern C# fundamentals, object-oriented design, LINQ, testing, and build a portfolio project.' },
];

const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const studyHours = [2, 2, 2, 2, 2, 5];
const learnHours = [1, 1, 1, 1, 1, 2];
const coreHours = [1, 1, 1, 1, 1, 3];

function addDays(dateString, days) {
  const date = dateString instanceof Date
    ? new Date(dateString.getTime())
    : new Date(`${dateString}T12:00:00`);
  date.setDate(date.getDate() + days);
  return date;
}

function formatDate(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function makeTaskSteps(taskId, hours, lessonTitle, description) {
  const minutes = hours * 60;
  const steps = taskId === 'learn'
    ? [
      ['Set a learning goal', `Read the lesson title and description: ${lessonTitle}. Write one thing you want to understand.`, 0.1],
      ['Study the lesson', `Use the linked reading or video to learn the main idea. Pause to note key terms and follow one example related to: ${description}`, 0.45],
      ['Practise from memory', 'Close or pause the resource and recreate the example yourself. Change one input or detail and observe what happens.', 0.35],
      ['Check your understanding', 'Write two takeaways and one question to revisit. Keep the notes short and specific.', 0.1],
    ]
    : [
      ['Break down the deliverable', `Turn this task into a small checklist: ${description}`, 0.1],
      ['Build the result', 'Work through the checklist one item at a time. Aim for a small, working result before polishing.', 0.55],
      ['Run and review it', 'Try the result with a normal example and one edge case. Fix the most important issue you find.', 0.25],
      ['Save your work', 'Save the code, notes, or artifact. Record what works and the next step if anything remains.', 0.1],
    ];
  let assigned = 0;
  return steps.map(([title, detail, share], index) => {
    const stepMinutes = index === steps.length - 1 ? minutes - assigned : Math.round(minutes * share);
    assigned += stepMinutes;
    return { title, detail, minutes: stepMinutes };
  });
}

export function buildSchedule(startDate = START_DATE, courseId = 'ai-engineer') {
  const courseData = {
    'ai-engineer': { courses, resources: dailyResources },
    python: { courses: pythonCourses, resources: pythonResourceWeeks },
    react: { courses: reactCourses, resources: reactResourceWeeks },
    typescript: { courses: typescriptCourses, resources: typescriptResourceWeeks },
    cybersecurity: { courses: cyberSecurityCourses, resources: cybersecurityResourceWeeks },
    csharp: { courses: cSharpCourses, resources: cSharpResourceWeeks },
  }[courseId] || { courses, resources: dailyResources };
  const selectedCourses = courseData.courses;
  const resources = courseData.resources;
  const planWeeks = selectedCourses.map((course, weekIndex) => {
    const firstDay = addDays(startDate, weekIndex * 7);
    let courseDayIndex = 0;
    const days = weekdayNames.map((_, weekdayIndex) => {
      const date = addDays(firstDay, weekdayIndex);
      const dateText = formatDate(date);
      const weekday = weekdayNames[date.getDay()];
      if (weekday === 'Sunday') {
        return {
          id: dateText, date: dateText, weekday, week: weekIndex + 1,
          hours: 0, rest: true, title: 'Rest and reset',
          description: 'Take the day off. Your weekly learning target is 15 hours across six study sessions.',
          tasks: [],
        };
      }
      const lessonIndex = courseDayIndex++;
      const [title, description, importance, coreDescription] = course.days[lessonIndex];
      const [resourceTitle, resourceUrl, resourceName, supplementaryResource] = resources[weekIndex][lessonIndex];
      return {
        id: dateText, date: dateText, weekday, week: weekIndex + 1, courseId,
        hours: studyHours[lessonIndex], rest: false, title, description,
        resource: resourceName, resourceTitle, resourceUrl, supplementaryResource, videoUrl: courseVideos[courseId]?.url, videoTitle: courseVideos[courseId]?.title, quizTopic: course.quiz,
        importance,
        spacedReviews: [],
        tasks: [
          { id: 'learn', label: `Learn · ${title}`, description, hours: learnHours[lessonIndex], steps: makeTaskSteps('learn', learnHours[lessonIndex], title, description) },
          { id: 'core', label: 'Core task', description: coreDescription, hours: coreHours[lessonIndex], importance, steps: makeTaskSteps('core', coreHours[lessonIndex], title, coreDescription) },
        ],
      };
    });
    return { number: weekIndex + 1, title: course.name, dateStart: formatDate(firstDay), dateEnd: formatDate(addDays(firstDay, 6)), days };
  });
  const schedule = planWeeks.flatMap((week) => week.days);
  const studyDays = schedule.filter((day) => !day.rest);
  studyDays.forEach((day, dayIndex) => {
    day.spacedReviews = [1, 3, 7, 14, 30, 60]
      .map((interval) => ({ interval, source: studyDays[dayIndex - interval] }))
      .filter(({ source }) => source)
      .slice(-3)
      .map(({ interval, source }) => ({ interval, sourceDate: source.date, sourceTitle: source.title }));
  });
  return { courseId, courseName: COURSE_LIST.find((course) => course.id === courseId)?.name || 'AI Engineer', weeks: planWeeks, schedule };
}

const defaultPlan = buildSchedule();
export const weeks = defaultPlan.weeks;
export const schedule = defaultPlan.schedule;

export function formatLongDate(dateString) {
  return new Intl.DateTimeFormat('en', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${dateString}T12:00:00Z`));
}

export function formatShortDate(dateString) {
  return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC' })
    .format(new Date(`${dateString}T12:00:00Z`));
}

export function currentDayIndex(days = schedule, startDate = START_DATE) {
  const today = formatDate(new Date());
  const index = days.findIndex((day) => day.date === today);
  return index >= 0 ? index : (today < startDate ? 0 : days.length - 1);
}
