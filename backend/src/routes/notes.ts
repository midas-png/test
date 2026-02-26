import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { validateBody } from '../middleware/validate';

const router = Router();
router.use(authMiddleware);

const createNoteSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  content: z.string().optional().default(''),
});

const updateNoteSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  content: z.string().optional(),
});

router.get('/', async (req: AuthRequest, res: Response) => {
  const userId = req.user!.userId;
  const notes = await prisma.note.findMany({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
  });
  res.json(notes);
});

router.get('/:id', async (req: AuthRequest, res: Response) => {
  const userId = req.user!.userId;
  const note = await prisma.note.findFirst({
    where: { id: req.params.id, userId },
  });
  if (!note) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }
  res.json(note);
});

router.post('/', validateBody(createNoteSchema), async (req: AuthRequest, res: Response) => {
  const userId = req.user!.userId;
  const { title, content } = req.body as z.infer<typeof createNoteSchema>;
  const note = await prisma.note.create({
    data: { title, content, userId },
  });
  res.status(201).json(note);
});

router.patch('/:id', validateBody(updateNoteSchema), async (req: AuthRequest, res: Response) => {
  const userId = req.user!.userId;
  const existing = await prisma.note.findFirst({
    where: { id: req.params.id, userId },
  });
  if (!existing) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }
  const body = req.body as z.infer<typeof updateNoteSchema>;
  const note = await prisma.note.update({
    where: { id: req.params.id },
    data: body,
  });
  res.json(note);
});

router.delete('/:id', async (req: AuthRequest, res: Response) => {
  const userId = req.user!.userId;
  const existing = await prisma.note.findFirst({
    where: { id: req.params.id, userId },
  });
  if (!existing) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }
  await prisma.note.delete({ where: { id: req.params.id } });
  res.status(204).send();
});

export default router;
