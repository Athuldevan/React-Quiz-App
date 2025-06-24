function Options({ question, answer, dispatch }) {
  const hasAnswered = answer != null;
  return (
    <div className="options">
      {question.options.map((option, index) => (
        <button
          // if user clicked any answer - add ClassName  'answer; .If the answer === correctOPtion add className = "correct " otherwise 'wrong'
          className={`btn btn-option ${index === answer ? "answer " : ""} ${
            hasAnswered
              ? index === question.correctOption
                ? "correct"
                : "wrong"
              : ""
          }  `}
          disabled={answer != null} //disable if there  was an answer
          onClick={() => dispatch({ type: "newAnswer", payload: index })}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Options;
