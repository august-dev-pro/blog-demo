
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Démarrage du seeding pour Prisma...');

  // --- 1. UTILISATEUR ADMIN ---
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('password123', salt);

  const adminUser = await prisma.user.create({
     data: {
      email: 'admin@nestcraft.com',
      password: hashedPassword,
      username: 'NestCraftAdmin',
      role: 'SUPER_ADMIN',
      isActive: true,
    },
  });
  console.log(`👑 Admin créé: ${adminUser.email}`);

  // --- 2. UTILISATEURS DÉMO ---
  const demoUsersData = [
    { email: 'emma.jones@demo.com', password: hashedPassword, username: 'EmmaJones', isActive: true },
    { email: 'lucas.martin@demo.com', password: hashedPassword, username: 'LucasMartin', isActive: true },
    { email: 'sophia.bernard@demo.com', password: hashedPassword, username: 'SophiaBernard', isActive: true },
    { email: 'alexandre.dubois@demo.com', password: hashedPassword, username: 'AlexandreDubois', isActive: true },
    { email: 'chloe.moreau@demo.com', password: hashedPassword, username: 'ChloeMoreau', isActive: true },
  ];

  await prisma.user.createMany({ data: demoUsersData, skipDuplicates: true });
  console.log('👥 Utilisateurs démo créés.');

  const allUsers = await prisma.user.findMany({ select: { id: true } });
  const userIds = allUsers.map(u => u.id);

  // --- 3. ARTICLES DE BLOG ---
  const postsData = [
    {
      title: 'Les bases de NestJS pour les développeurs modernes',
      content: 'Découvrez comment construire une API robuste et maintenable avec NestJS...',
      published: true,
      authorId: userIds[1],
    },
    {
      title: 'Comment sécuriser votre API avec JWT',
      content: 'L’authentification JWT est un standard pour sécuriser les APIs...',
      published: true,
      authorId: userIds[2],
    },
    {
      title: 'Optimiser les performances d’une API Node.js',
      content: 'Découvrez les meilleures pratiques pour améliorer les performances...',
      published: true,
      authorId: userIds[3],
    },
    {
      title: 'Introduction à Prisma ORM',
      content: 'Prisma est un ORM moderne qui simplifie les interactions avec la base de données...',
      published: true,
      authorId: userIds[4],
    },
    {
      title: 'Comprendre la Clean Architecture',
      content: 'La Clean Architecture permet de séparer la logique métier du reste du code...',
      published: false,
      authorId: userIds[0],
    },
  ];
  await prisma.post.createMany({ data: postsData, skipDuplicates: true });
  console.log('📝 Articles créés.');

  const allPosts = await prisma.post.findMany({ select: { id: true } });
  const postIds = allPosts.map(p => p.id);

  // --- 4. COMMENTAIRES DÉMO ---
  const commentsData = [
    { content: 'Excellent article ! J’ai pu appliquer ces conseils directement sur mon projet NestJS.', postId: postIds[0], authorId: userIds[2] },
    { content: 'Très clair et bien expliqué, merci pour le partage sur Prisma 👏', postId: postIds[3], authorId: userIds[0] },
    { content: 'Je ne connaissais pas JWT avant cet article, c’est une vraie révélation.', postId: postIds[1], authorId: userIds[4] },
    { content: 'La Clean Architecture m’a toujours paru floue, cet article m’a enfin éclairé.', postId: postIds[4], authorId: userIds[1] },
    { content: 'Merci pour ce contenu ! J’aimerais voir un tutoriel complet avec NestJS + Prisma.', postId: postIds[2], authorId: userIds[3] },
  ];
  await prisma.comment.createMany({ data: commentsData, skipDuplicates: true });
  console.log('💬 Commentaires créés.');

  console.log('✅ Seeding terminé avec succès ! 🚀');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding Prisma:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
