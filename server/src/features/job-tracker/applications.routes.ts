import { Router } from 'express';
import { prisma } from '../../db.ts';

export function createApplicationsRouter(userId: string) {
  const router = Router();

  router.post('/', async (request, response) => {
    const body: unknown = request.body;

    if (
      typeof body !== 'object' ||
      body === null ||
      !('companyName' in body) ||
      typeof body.companyName !== 'string' ||
      !('jobTitle' in body) ||
      typeof body.jobTitle !== 'string'
    ) {
      response.status(400).json({ error: 'Company name and job title are required.' });
      return;
    }

    const companyName = body.companyName.trim();
    const jobTitle = body.jobTitle.trim();

    if (!companyName || !jobTitle || companyName.length > 200 || jobTitle.length > 200) {
      response.status(400).json({ error: 'Enter 1 to 200 characters for each field.' });
      return;
    }

    const application = await prisma.jobApplication.create({
      data: { companyName, jobTitle, userId },
      select: { id: true, companyName: true, jobTitle: true, status: true },
    });

    response.status(201).json(application);
  });

  return router;
}