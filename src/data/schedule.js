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

export function buildSchedule(startDate = START_DATE) {
  const planWeeks = courses.map((course, weekIndex) => {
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
      const [resourceTitle, resourceUrl, resourceName] = dailyResources[weekIndex][lessonIndex];
      return {
        id: dateText, date: dateText, weekday, week: weekIndex + 1,
        hours: studyHours[lessonIndex], rest: false, title, description,
        resource: resourceName, resourceTitle, resourceUrl, quizTopic: course.quiz,
        importance,
        spacedReviews: [],
        tasks: [
          { id: 'learn', label: `Learn · ${title}`, description, hours: learnHours[lessonIndex] },
          { id: 'core', label: 'Core task', description: coreDescription, hours: coreHours[lessonIndex], importance },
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
  return { weeks: planWeeks, schedule };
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
