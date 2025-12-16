import { UserModel } from "../models/User";
import { CategoryModel } from "../models/Category";
import { MangaModel } from "../models/Manga";
import { OrderModel } from "../models/Order";
import { IOrderItem } from "../models/OrderItem";
import { generateToken } from "../auth/generateToken"; 
import bcrypt from "bcrypt";

export const resolvers = {
  Query: {
    users: async () => {
      return UserModel.find({ isDeleted: false });
    },

    categories: async () => {
      return CategoryModel.find({ isDeleted: false }).sort({ sortOrder: 1 });
    },

    mangas: async () => {
      return MangaModel.find({ isDeleted: false }).populate("category");
    },

    orders: async () => {
      return OrderModel.find({ isDeleted: false })
        .populate("user")
        .populate("items.manga");
    },
  },

  Mutation: {
    createUser: async (_: unknown, { input }: any) => {
      const { email, password, name } = input;

      const existing = await UserModel.findOne({ email });
      if (existing) {
        throw new Error("User with this email already exists");
      }

      const passwordHash = await bcrypt.hash(password, 10);

      const user = new UserModel({
        email,
        passwordHash,
        name,
      });

      await user.save();
      return user;
    },

    register: async (_: unknown, { input }: any) => {
    const { email, password, name } = input;

    const existing = await UserModel.findOne({ email });
    if (existing) {
    throw new Error("User already exists");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = new UserModel({
    email,
    passwordHash,
    name,
    });

    await user.save();

    const token = generateToken(user.id);

    return { token, user };
    },

    login: async (_: unknown, { email, password }: any) => {
  const user = await UserModel.findOne({ email });
  if (!user) {
    throw new Error("User not found");
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw new Error("Invalid password");
  }

  const token = generateToken(user.id);

  return { token, user };
},


    createCategory: async (_: unknown, { input }: any) => {
      const { name, slug, description, sortOrder } = input;

      const existing = await CategoryModel.findOne({ slug });
      if (existing) {
        throw new Error("Category with this slug already exists");
      }

      const category = new CategoryModel({
        name,
        slug,
        description: description ?? "",
        sortOrder: sortOrder ?? 0,
      });

      await category.save();
      return category;
    },

    createManga: async (_: unknown, { input }: any) => {
      const { title, author, price, stock, categoryId, description, coverImageUrl } = input;

      const category = await CategoryModel.findById(categoryId);
      if (!category || category.isDeleted) {
        throw new Error("Category not found");
      }

      const manga = new MangaModel({
        title,
        author,
        price,
        stock,
        category: category._id,
        description,
        coverImageUrl,
      });

      await manga.save();
      return manga.populate("category");
    },

    createOrder: async (_: unknown, { input }: any, context: any) => {
  if (!context.currentUserId) {
    throw new Error("Not authenticated");
  }

  const userId = context.currentUserId;
  const { items } = input;

  const user = await UserModel.findById(userId);
  if (!user || user.isDeleted) {
    throw new Error("User not found");
  }

  if (!items || items.length === 0) {
    throw new Error("Order must contain at least one item");
  }

  const orderItems: any[] = [];
  let totalPrice = 0;

  for (const item of items) {
    const manga = await MangaModel.findById(item.mangaId);
    if (!manga || manga.isDeleted) {
      throw new Error("Manga not found");
    }

    const quantity = item.quantity;
    const price = manga.price * quantity;
    totalPrice += price;

    orderItems.push({
      manga: manga._id,
      quantity,
      price: manga.price,
      titleSnapshot: manga.title,
      coverSnapshot: manga.coverImageUrl,
    });
  }

  const order = new OrderModel({
    user: user._id,
    items: orderItems,
    totalPrice,
  });

  await order.save();

  return OrderModel.findById(order._id)
    .populate("user")
    .populate("items.manga");
},
  },
};
