function Progress({answer,index, totalQuestion, points, maxPoints, numQuestions}) {
  return (
    <header className="progress">
      
      <progress max = {numQuestions} value = {index + Number(answer != null)}></progress>
      <p>
        
        Question : <strong>{index + 1 } / </strong> {totalQuestion}
      </p>
      <p><strong>{points}</strong> / {maxPoints}</p>
    </header>
  );
}

export default Progress;
