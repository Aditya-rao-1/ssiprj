export const faq = [
  {
    id: "0",
    question: "What is the purpose of the AI-based Soil-Structure Interaction (SSI) system?",
    answer:
      "The system predicts how structures behave when interacting with different soil conditions. It helps engineers estimate displacement, settlement, stresses, and overall structural safety using AI-driven models.",
  },
  {
    id: "1",
    question: "How does the AI model analyze Soil-Structure Interaction?",
    answer:
      "The model processes soil properties, structural parameters, and loading conditions using machine learning and deep learning techniques to predict SSI responses more efficiently than traditional numerical methods.",
  },
  {
    id: "2",
    question: "What kind of data is used to train the SSI model?",
    answer:
      "The system uses soil parameters, foundation characteristics, seismic or static loads, and results from FEM/BEM simulations or field tests to build an accurate and reliable dataset.",
  },
  {
    id: "3",
    question: "Can this AI model replace traditional FEM/BEM simulations?",
    answer:
      "The AI model is not a full replacement but a fast, intelligent alternative for preliminary analysis. It complements traditional FEM/BEM methods by offering quicker predictions and design guidance.",
  },
  {
    id: "4",
    question: "How accurate are the predictions made by the system?",
    answer:
      "Accuracy is evaluated using metrics such as R-squared, MAE, and RMSE. The model is tuned through cross-validation and compared against validated FEM/BEM outputs to ensure reliability.",
  },
  {
    id: "5",
    question: "Does the user need experience in AI or machine learning?",
    answer:
      "No. The system is built for engineers and students, providing a user-friendly interface where they only need to input soil, structural, and loading parameters to get predictions.",
  },
  {
    id: "6",
    question: "Can the system simulate different soil and foundation types?",
    answer:
      "Yes, it can simulate a wide range of soils—such as clay, sand, dense or loose soil—and foundation types like shallow and deep foundations under varying loading conditions.",
  },
  {
    id: "7",
    question: "How does the system assist in foundation design?",
    answer:
      "The model provides predicted settlements, stresses, and performance indicators along with safety recommendations aligned with structural and geotechnical design codes.",
  },
  {
    id: "8",
    question: "What technologies are used to develop this SSI prediction tool?",
    answer:
      "The system is developed using Python, TensorFlow, Keras, Scikit-learn, and numerical tools like ABAQUS or PLAXIS for simulation-based dataset generation. A GUI is created using Flask or Tkinter.",
  },
  {
    id: "9",
    question: "Who can benefit from using this AI-based SSI system?",
    answer:
      "Civil engineers, geotechnical engineers, structural designers, researchers, and students can use this tool for fast SSI analysis, design optimization, and academic research.",
  },
];

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";



export const socialMedia = [
  {
    id: 1,
    icon: FaGithub,
    url: "https://github.com/Aditya-rao-1",
  },
  {
    id: 2,
    icon: SiGmail,
    copy: true,
    email: "raoaditya840@gmail.com",
  },
  {
    id: 3,
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/aditya-rao-7044a3317/",
  },
];

