import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🧹 Clearing existing data...");

  // Delete all data in correct order (respect foreign key constraints)
  await prisma.impactVideo.deleteMany();
  await prisma.cSRPayment.deleteMany();
  await prisma.restaurantPayment.deleteMany();
  await prisma.foodDonation.deleteMany();
  await prisma.restaurantOnboardingRequest.deleteMany();
  await prisma.cSRPartnershipInquiry.deleteMany();
  await prisma.contactFormSubmission.deleteMany();
  await prisma.passwordResetToken.deleteMany();
  await prisma.emailVerificationToken.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.cSRPartner.deleteMany();
  await prisma.user.deleteMany();

  console.log("✅ All data cleared!");
  console.log("🌱 Seeding database with dummy data...");

  const hashedPassword = await bcrypt.hash("password123", 10);

  // Create Admin User
  const adminUser = await prisma.user.create({
    data: {
      email: "admin@bhamasha.com",
      name: "Admin User",
      passwordHash: hashedPassword,
      emailVerified: new Date(),
      role: "ADMIN",
    },
  });

  console.log("✅ Admin user created");

  // Create CSR Partners
  const csrPartners = await Promise.all([
    prisma.cSRPartner.create({
      data: {
        companyName: "Tech Giants India Pvt Ltd",
        contactPersonName: "Rajesh Kumar",
        contactEmail: "rajesh@techgiants.com",
        contactPhone: "+91 98765 43210",
        city: "Mumbai",
        status: "active",
        totalSpent: 0,
        users: {
          create: {
            email: "csr1@techgiants.com",
            name: "CSR Manager - Tech Giants",
            passwordHash: hashedPassword,
            emailVerified: new Date(),
            role: "CSR",
          },
        },
      },
    }),
    prisma.cSRPartner.create({
      data: {
        companyName: "Green Energy Solutions",
        contactPersonName: "Priya Sharma",
        contactEmail: "priya@greenenergy.com",
        contactPhone: "+91 99876 54321",
        city: "Bangalore",
        status: "active",
        totalSpent: 0,
        users: {
          create: {
            email: "csr2@greenenergy.com",
            name: "CSR Manager - Green Energy",
            passwordHash: hashedPassword,
            emailVerified: new Date(),
            role: "CSR",
          },
        },
      },
    }),
    prisma.cSRPartner.create({
      data: {
        companyName: "Financial Services Corp",
        contactPersonName: "Amit Patel",
        contactEmail: "amit@financialservices.com",
        contactPhone: "+91 98888 77777",
        city: "Delhi",
        status: "active",
        totalSpent: 0,
        users: {
          create: {
            email: "csr3@financialservices.com",
            name: "CSR Manager - Financial Services",
            passwordHash: hashedPassword,
            emailVerified: new Date(),
            role: "CSR",
          },
        },
      },
    }),
  ]);

  console.log(`✅ Created ${csrPartners.length} CSR partners`);

  // Create Restaurant Users first
  const restaurantUsers = await Promise.all([
    prisma.user.create({
      data: {
        email: "restaurant1@annapurna.com",
        name: "Manager - Annapurna",
        passwordHash: hashedPassword,
        emailVerified: new Date(),
        role: "RESTAURANT",
      },
    }),
    prisma.user.create({
      data: {
        email: "restaurant2@sagarratna.com",
        name: "Manager - Sagar Ratna",
        passwordHash: hashedPassword,
        emailVerified: new Date(),
        role: "RESTAURANT",
      },
    }),
    prisma.user.create({
      data: {
        email: "restaurant3@karims.com",
        name: "Manager - Karims",
        passwordHash: hashedPassword,
        emailVerified: new Date(),
        role: "RESTAURANT",
      },
    }),
    prisma.user.create({
      data: {
        email: "restaurant4@bhojangrih.com",
        name: "Manager - Bhojan Grih",
        passwordHash: hashedPassword,
        emailVerified: new Date(),
        role: "RESTAURANT",
      },
    }),
  ]);

  // Create Restaurants
  const restaurants = await Promise.all([
    prisma.restaurant.create({
      data: {
        name: "Annapurna Restaurant",
        email: "contact@annapurna.com",
        phone: "+91 98765 11111",
        address: "123 MG Road",
        city: "Mumbai",
        ownerId: restaurantUsers[0].id,
      },
    }),
    prisma.restaurant.create({
      data: {
        name: "Sagar Ratna",
        email: "contact@sagarratna.com",
        phone: "+91 98765 22222",
        address: "456 Brigade Road",
        city: "Bangalore",
        ownerId: restaurantUsers[1].id,
      },
    }),
    prisma.restaurant.create({
      data: {
        name: "Karim's Restaurant",
        email: "contact@karims.com",
        phone: "+91 98765 33333",
        address: "789 Chandni Chowk",
        city: "Delhi",
        ownerId: restaurantUsers[2].id,
      },
    }),
    prisma.restaurant.create({
      data: {
        name: "Bhojan Grih",
        email: "contact@bhojangrih.com",
        phone: "+91 98765 44444",
        address: "321 Park Street",
        city: "Pune",
        ownerId: restaurantUsers[3].id,
      },
    }),
  ]);

  console.log(`✅ Created ${restaurants.length} restaurants`);

  // Create CSR Payments (Contributions from CSR partners)
  const csrPayments = await Promise.all([
    prisma.cSRPayment.create({
      data: {
        csrPartnerId: csrPartners[0].id,
        amount: 250000,
        paymentDate: new Date("2024-11-15"),
        paymentMethod: "bank_transfer",
        transactionRef: "TXN001",
        description: "First contribution for meal program",
        paymentType: "deposit",
        status: "completed",
      },
    }),
    prisma.cSRPayment.create({
      data: {
        csrPartnerId: csrPartners[0].id,
        amount: 250000,
        paymentDate: new Date("2024-12-01"),
        paymentMethod: "bank_transfer",
        transactionRef: "TXN002",
        description: "Second contribution for meal program",
        paymentType: "deposit",
        status: "completed",
      },
    }),
    prisma.cSRPayment.create({
      data: {
        csrPartnerId: csrPartners[1].id,
        amount: 400000,
        paymentDate: new Date("2024-11-20"),
        paymentMethod: "upi",
        transactionRef: "TXN003",
        description: "Contribution for community feeding",
        paymentType: "deposit",
        status: "completed",
      },
    }),
    prisma.cSRPayment.create({
      data: {
        csrPartnerId: csrPartners[1].id,
        amount: 350000,
        paymentDate: new Date("2024-12-05"),
        paymentMethod: "bank_transfer",
        transactionRef: "TXN004",
        description: "Additional contribution",
        paymentType: "deposit",
        status: "completed",
      },
    }),
    prisma.cSRPayment.create({
      data: {
        csrPartnerId: csrPartners[2].id,
        amount: 500000,
        paymentDate: new Date("2024-11-25"),
        paymentMethod: "bank_transfer",
        transactionRef: "TXN005",
        description: "Corporate CSR initiative",
        paymentType: "deposit",
        status: "completed",
      },
    }),
    prisma.cSRPayment.create({
      data: {
        csrPartnerId: csrPartners[2].id,
        amount: 500000,
        paymentDate: new Date("2024-12-03"),
        paymentMethod: "cheque",
        transactionRef: "CHQ123456",
        description: "Year-end contribution",
        paymentType: "deposit",
        status: "completed",
      },
    }),
  ]);

  console.log(`✅ Created ${csrPayments.length} CSR payments`);

  // Create Restaurant Payments
  const restaurantPayments = await Promise.all([
    prisma.restaurantPayment.create({
      data: {
        restaurantId: restaurants[0].id,
        amount: 150000,
        paymentDate: new Date("2024-11-28"),
        paymentMethod: "bank_transfer",
        transactionRef: "PAYR001",
        description: "Payment for 3000 meals served",
        status: "completed",
      },
    }),
    prisma.restaurantPayment.create({
      data: {
        restaurantId: restaurants[1].id,
        amount: 200000,
        paymentDate: new Date("2024-11-29"),
        paymentMethod: "bank_transfer",
        transactionRef: "PAYR002",
        description: "Payment for 4000 meals served",
        status: "completed",
      },
    }),
    prisma.restaurantPayment.create({
      data: {
        restaurantId: restaurants[2].id,
        amount: 175000,
        paymentDate: new Date("2024-11-30"),
        paymentMethod: "upi",
        transactionRef: "PAYR003",
        description: "Payment for 3500 meals served",
        status: "completed",
      },
    }),
    prisma.restaurantPayment.create({
      data: {
        restaurantId: restaurants[3].id,
        amount: 125000,
        paymentDate: new Date("2024-12-01"),
        paymentMethod: "bank_transfer",
        transactionRef: "PAYR004",
        description: "Payment for 2500 meals served",
        status: "completed",
      },
    }),
    prisma.restaurantPayment.create({
      data: {
        restaurantId: restaurants[0].id,
        amount: 180000,
        paymentDate: new Date("2024-12-05"),
        paymentMethod: "bank_transfer",
        transactionRef: "PAYR005",
        description: "Payment for 3600 meals served",
        status: "completed",
      },
    }),
  ]);

  console.log(`✅ Created ${restaurantPayments.length} restaurant payments`);

  // Create Food Donations
  const donations = await Promise.all([
    prisma.foodDonation.create({
      data: {
        restaurantId: restaurants[0].id,
        foodType: "Vegetarian Meals",
        weightKg: 150.0,
        peopleCount: 300,
        pickupReadyTime: new Date("2024-11-20T12:00:00"),
        comments: "Community meal service",
        status: "delivered",
        images: [],
      },
    }),
    prisma.foodDonation.create({
      data: {
        restaurantId: restaurants[1].id,
        foodType: "Mixed Meals",
        weightKg: 200.0,
        peopleCount: 400,
        pickupReadyTime: new Date("2024-11-22T13:00:00"),
        comments: "Weekend community feeding",
        status: "delivered",
        images: [],
      },
    }),
    prisma.foodDonation.create({
      data: {
        restaurantId: restaurants[2].id,
        foodType: "Non-Vegetarian Meals",
        weightKg: 175.0,
        peopleCount: 350,
        pickupReadyTime: new Date("2024-11-25T12:30:00"),
        comments: "Daily meal distribution",
        status: "delivered",
        images: [],
      },
    }),
    prisma.foodDonation.create({
      data: {
        restaurantId: restaurants[3].id,
        foodType: "Vegetarian Meals",
        weightKg: 125.0,
        peopleCount: 250,
        pickupReadyTime: new Date("2024-11-28T11:00:00"),
        comments: "Community lunch program",
        status: "delivered",
        images: [],
      },
    }),
    prisma.foodDonation.create({
      data: {
        restaurantId: restaurants[0].id,
        foodType: "Vegetarian Meals",
        weightKg: 180.0,
        peopleCount: 360,
        pickupReadyTime: new Date("2024-12-02T12:00:00"),
        comments: "Monthly meal service",
        status: "delivered",
        images: [],
      },
    }),
  ]);

  console.log(`✅ Created ${donations.length} donations`);

  // Create Impact Videos
  const impactVideos = await Promise.all([
    prisma.impactVideo.create({
      data: {
        csrPartnerId: csrPartners[0].id,
        title: "Tech Giants Community Impact 2024",
        description:
          "Our contribution to feeding underprivileged communities through Bhamasha platform",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        peopleImpacted: 5000,
        mealsServed: 6000,
        status: "published",
      },
    }),
    prisma.impactVideo.create({
      data: {
        csrPartnerId: csrPartners[1].id,
        title: "Green Energy CSR Initiative",
        description: "Feeding families and supporting local restaurants",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        peopleImpacted: 7500,
        mealsServed: 7500,
        status: "published",
      },
    }),
    prisma.impactVideo.create({
      data: {
        csrPartnerId: csrPartners[2].id,
        title: "Financial Services Corp Community Program",
        description: "Year-end impact report on our meal donation program",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        peopleImpacted: 10000,
        mealsServed: 10000,
        status: "published",
      },
    }),
  ]);

  console.log(`✅ Created ${impactVideos.length} impact videos`);

  console.log("\n🎉 Database seeded successfully!");
  console.log("\n📊 Summary:");
  console.log(`   - Admin: admin@bhamasha.com / password123`);
  console.log(
    `   - CSR Partners: ${csrPartners.length} (csr1@techgiants.com, csr2@greenenergy.com, csr3@financialservices.com)`
  );
  console.log(`   - Restaurants: ${restaurants.length}`);
  console.log(
    `   - CSR Payments: ${csrPayments.length} (Total: ₹${csrPayments
      .reduce((sum, p) => sum + p.amount, 0)
      .toLocaleString("en-IN")})`
  );
  console.log(
    `   - Restaurant Payments: ${
      restaurantPayments.length
    } (Total: ₹${restaurantPayments
      .reduce((sum, p) => sum + p.amount, 0)
      .toLocaleString("en-IN")})`
  );
  console.log(
    `   - Donations: ${donations.length} (Total people fed: ${donations
      .reduce((sum, d) => sum + d.peopleCount, 0)
      .toLocaleString("en-IN")})`
  );
  console.log(`   - Impact Videos: ${impactVideos.length}`);
  console.log("\n   All passwords: password123");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
