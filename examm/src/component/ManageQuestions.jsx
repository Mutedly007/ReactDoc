import { useEffect } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Alert, Button, Card, Col, Form, ListGroup, Row } from 'react-bootstrap';
import { useQuizStore } from '../store/quizStore';

const questionSchema = z.object({
  question: z.string().trim().min(1, 'Question is required.'),
  option1: z.string().trim().min(1, 'Option 1 is required.'),
  option2: z.string().trim().min(1, 'Option 2 is required.'),
  option3: z.string().trim().min(1, 'Option 3 is required.'),
  correctAnswer: z.coerce
    .number({ message: 'Correct answer is required.' })
    .int('Correct answer must be an integer.')
    .min(0, 'Correct answer must be between 0 and 2.')
    .max(2, 'Correct answer must be between 0 and 2.'),
  subject: z.string().trim().min(1, 'Subject is required.'),
});

function ManageQuestions() {
  const {
    questions,
    isLoading,
    error,
    fetchQuestions,
    addQuestion,
    deleteQuestion,
    getUniqueSubjects,
  } = useQuizStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(questionSchema),
    defaultValues: {
      question: '',
      option1: '',
      option2: '',
      option3: '',
      correctAnswer: 0,
      subject: '',
    },
  });

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  const subjects = getUniqueSubjects();

  const onSubmit = async (values) => {
    const payload = {
      question: values.question,
      options: [values.option1, values.option2, values.option3],
      correctAnswer: values.correctAnswer,
      subject: values.subject,
    };

    const isSaved = await addQuestion(payload);
    if (isSaved) {
      reset({
        question: '',
        option1: '',
        option2: '',
        option3: '',
        correctAnswer: 0,
        subject: values.subject,
      });
    }
  };

  return (
    <Row className="g-4">
      <Col lg={6}>
        <Card className="shadow-sm h-100">
          <Card.Body>
            <h2 className="mb-3">Add a New Question</h2>
            <Form onSubmit={handleSubmit(onSubmit)}>
              <Form.Group className="mb-3">
                <Form.Label>Question</Form.Label>
                <Form.Control type="text" {...register('question')} />
                {errors.question && <small className="text-danger">{errors.question.message}</small>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Option 1</Form.Label>
                <Form.Control type="text" {...register('option1')} />
                {errors.option1 && <small className="text-danger">{errors.option1.message}</small>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Option 2</Form.Label>
                <Form.Control type="text" {...register('option2')} />
                {errors.option2 && <small className="text-danger">{errors.option2.message}</small>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Option 3</Form.Label>
                <Form.Control type="text" {...register('option3')} />
                {errors.option3 && <small className="text-danger">{errors.option3.message}</small>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Correct Answer (0, 1 or 2)</Form.Label>
                <Form.Select {...register('correctAnswer')}>
                  <option value={0}>0 - Option 1 is correct</option>
                  <option value={1}>1 - Option 2 is correct</option>
                  <option value={2}>2 - Option 3 is correct</option>
                </Form.Select>
                {errors.correctAnswer && <small className="text-danger">{errors.correctAnswer.message}</small>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Subject</Form.Label>
                <Form.Select {...register('subject')}>
                  <option value="">Select subject</option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </Form.Select>
                {errors.subject && <small className="text-danger">{errors.subject.message}</small>}
              </Form.Group>

              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Add question'}
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Col>

      <Col lg={6}>
        <Card className="shadow-sm h-100">
          <Card.Body>
            <h2 className="mb-3">Existing Questions</h2>
            {isLoading && <Alert variant="info">Loading...</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}
            {!isLoading && questions.length === 0 && (
              <Alert variant="warning">No questions available.</Alert>
            )}

            <ListGroup>
              {questions.map((item) => (
                <ListGroup.Item key={item.id}>
                  <div className="d-flex justify-content-between gap-2">
                    <div>
                      <strong>{item.question}</strong>
                      <div className="text-muted small">Subject: {item.subject}</div>
                    </div>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => deleteQuestion(item.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

export default ManageQuestions;
