import express, { type ErrorRequestHandler } from 'express';
import { port } from './config.ts';
import { authRouter } from './features/auth/auth.routes.ts';

const app = express();

app.use(express.json());

app.use('/api/auth', authRouter);

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' });
});

const developmentUserId = process.env.JOB_TRACKER_DEV_USER_ID;

if (process.env.NODE_ENV === 'development' && developmentUserId) {
  const { createApplicationsRouter } = await import(
    './features/job-tracker/applications.routes.ts'
  );

  app.use('/api/applications', createApplicationsRouter(developmentUserId));
}

app.use((_request, response) => {
  response.status(404).json({ error: 'Route not found.' });
});

const handleError: ErrorRequestHandler = (error: unknown, _request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    typeof error.status === 'number' &&
    Number.isInteger(error.status) &&
    error.status >= 400 &&
    error.status <= 499
  ) {
    response.status(error.status).json({ error: 'Invalid request.' });
    return;
  }

  response.status(500).json({ error: 'Internal server error.' });
};

app.use(handleError);

app.listen(port, 'localhost');