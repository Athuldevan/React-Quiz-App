function StartScreen({ numQuestions, dispatch }) {
  return (
    <div className="start">
      <h3 className="start">
        Welcome to the react quix
        <p>{numQuestions} questions to test your React knowlw\edge</p>
        <button onClick={() => dispatch({ type: "start" })} className="btn">lets start</button>
      </h3>
    </div>
  );
}

export default StartScreen;
