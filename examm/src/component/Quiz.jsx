import { useEffect } from 'react';
import { Alert, Badge, Button, Card } from 'react-bootstrap';
import { useQuizStore } from '../store/quizStore';

function Quiz() {
  const {
    questions,
    currentIndex,
    score,
    ratings,
    userAnswers,
    isLoading,
    error,
    fetchQuestions,
    answerQuestion,
    nextQuestion,
    retakeQuiz,
    setRating,
    getAverageRating,
  } = useQuizStore();

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  const isFinished = questions.length > 0 && currentIndex >= questions.length;
  const question = !isFinished ? questions[currentIndex] : null;
  const currentAnswer = question ? userAnswers[question.id] : null;
  const selectedIndex = currentAnswer?.selectedIndex;
  const canGoNext = Boolean(currentAnswer);

  const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
  const averageRating = getAverageRating();

  const handleRetake = () => {
    retakeQuiz();
  };

  if (isLoading) {
    return <Alert variant="info">Loading questions...</Alert>;
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  if (questions.length === 0) {
    return <Alert variant="warning">No questions found in db.json.</Alert>;
  }

  if (isFinished) {
    return (
      <Card className="quiz-card shadow-sm">
        <Card.Body>
          <h2 className="mb-3">Quiz Finished</h2>
          <p className="mb-2">Final score: {score} / {questions.length}</p>
          <p className="mb-3">Success rate: <strong>{percentage}%</strong></p>
          <p className="mb-4">Average rating: <Badge bg="secondary">{averageRating} / 5</Badge></p>
          {percentage < 100 && (
            <Button variant="primary" onClick={handleRetake}>Retake</Button>
          )}
        </Card.Body>
      </Card>
    );
  }

  const questionNumber = currentIndex + 1;

  return (
    <Card className="quiz-card shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="mb-0">Question {questionNumber}/{questions.length}</h2>
          <Badge bg="dark">Score: {score}</Badge>
        </div>

        <p className="mb-3"><strong>{question.question}</strong></p>

        <div className="d-grid gap-2 mb-4">
          {question.options.map((option, index) => {
            let variant = 'outline-secondary';
            if (selectedIndex === index) {
              variant = currentAnswer.isCorrect ? 'success' : 'danger';
            }

            return (
              <Button
                key={option}
                variant={variant}
                onClick={() => answerQuestion(question.id, index)}
                disabled={Boolean(currentAnswer)}
              >
                {option}
              </Button>
            );
          })}
        </div>

        <div className="mb-4">
          <p className="mb-2">Rate this question:</p>
          <div className="d-flex gap-2 flex-wrap">
            {[1, 2, 3, 4, 5].map((starValue) => (
              <Button
                key={starValue}
                size="sm"
                variant={ratings[question.id] === starValue ? 'warning' : 'outline-warning'}
                onClick={() => setRating(question.id, starValue)}
              >
                {starValue}
              </Button>
            ))}
          </div>
        </div>

        {canGoNext && (
          <Button variant="primary" onClick={nextQuestion}>Next</Button>
        )}
      </Card.Body>
    </Card>
  );
}

export default Quiz;
