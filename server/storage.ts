import { 
  users, healthProfiles, foodItems, meals, mealItems, healthMetrics, healthGoals, aiRecommendations,
  type User, type InsertUser, 
  type HealthProfile, type InsertHealthProfile,
  type FoodItem, type InsertFoodItem,
  type Meal, type InsertMeal,
  type MealItem, type InsertMealItem,
  type HealthMetric, type InsertHealthMetric,
  type HealthGoal, type InsertHealthGoal,
  type AiRecommendation, type InsertAiRecommendation
} from "@shared/schema";
import { db } from "./db";
import { and, eq, or, ilike } from "drizzle-orm";

// Interface for all CRUD operations
export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Health profile operations
  getHealthProfile(userId: number): Promise<HealthProfile | undefined>;
  createHealthProfile(profile: InsertHealthProfile): Promise<HealthProfile>;
  updateHealthProfile(userId: number, profile: Partial<InsertHealthProfile>): Promise<HealthProfile | undefined>;
  
  // Food items operations
  getFoodItem(id: number): Promise<FoodItem | undefined>;
  getFoodItemByBarcode(barcode: string): Promise<FoodItem | undefined>;
  searchFoodItems(query: string): Promise<FoodItem[]>;
  createFoodItem(item: InsertFoodItem): Promise<FoodItem>;
  
  // Meals operations
  getMeal(id: number): Promise<Meal | undefined>;
  getUserMeals(userId: number): Promise<Meal[]>;
  createMeal(meal: InsertMeal): Promise<Meal>;
  addFoodItemToMeal(mealItem: InsertMealItem): Promise<MealItem>;
  getMealItems(mealId: number): Promise<MealItem[]>;
  
  // Health metrics operations
  getHealthMetrics(userId: number, limit?: number): Promise<HealthMetric[]>;
  createHealthMetric(metric: InsertHealthMetric): Promise<HealthMetric>;
  
  // Health goals operations
  getHealthGoals(userId: number): Promise<HealthGoal[]>;
  getHealthGoal(id: number): Promise<HealthGoal | undefined>;
  createHealthGoal(goal: InsertHealthGoal): Promise<HealthGoal>;
  updateHealthGoal(id: number, goal: Partial<InsertHealthGoal>): Promise<HealthGoal | undefined>;
  
  // AI recommendations operations
  getAiRecommendations(userId: number): Promise<AiRecommendation[]>;
  createAiRecommendation(recommendation: InsertAiRecommendation): Promise<AiRecommendation>;
  markRecommendationAsActioned(id: number): Promise<AiRecommendation | undefined>;
}

// Implementation using PostgreSQL and Drizzle ORM
export class PostgresStorage implements IStorage {
  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values([insertUser]).returning();
    return result[0];
  }

  // Health profile operations
  async getHealthProfile(userId: number): Promise<HealthProfile | undefined> {
    const result = await db.select().from(healthProfiles).where(eq(healthProfiles.userId, userId)).limit(1);
    return result[0];
  }

  async createHealthProfile(profile: InsertHealthProfile): Promise<HealthProfile> {
    const result = await db.insert(healthProfiles).values([profile]).returning();
    return result[0];
  }

  async updateHealthProfile(userId: number, profile: Partial<InsertHealthProfile>): Promise<HealthProfile | undefined> {
    const updateData: any = { ...profile };
    if (Object.keys(updateData).length > 0) {
      updateData.updatedAt = new Date();
    }
    
    const result = await db
      .update(healthProfiles)
      .set(updateData)
      .where(eq(healthProfiles.userId, userId))
      .returning();
    return result[0];
  }

  // Food items operations
  async getFoodItem(id: number): Promise<FoodItem | undefined> {
    const result = await db.select().from(foodItems).where(eq(foodItems.id, id)).limit(1);
    return result[0];
  }

  async getFoodItemByBarcode(barcode: string): Promise<FoodItem | undefined> {
    const result = await db.select().from(foodItems).where(eq(foodItems.barcode, barcode)).limit(1);
    return result[0];
  }

  async searchFoodItems(query: string): Promise<FoodItem[]> {
    // Simple ILIKE search on name or brand
    const result = await db
      .select()
      .from(foodItems)
      .where(
        or(
          ilike(foodItems.name, `%${query}%`),
          ilike(foodItems.brand, `%${query}%`)
        )
      )
      .limit(20);
    return result;
  }

  async createFoodItem(item: InsertFoodItem): Promise<FoodItem> {
    const result = await db.insert(foodItems).values([item]).returning();
    return result[0];
  }

  // Meals operations
  async getMeal(id: number): Promise<Meal | undefined> {
    const result = await db.select().from(meals).where(eq(meals.id, id)).limit(1);
    return result[0];
  }

  async getUserMeals(userId: number): Promise<Meal[]> {
    return await db.select().from(meals).where(eq(meals.userId, userId)).orderBy(meals.consumedAt);
  }

  async createMeal(meal: InsertMeal): Promise<Meal> {
    const result = await db.insert(meals).values([meal]).returning();
    return result[0];
  }

  async addFoodItemToMeal(mealItem: InsertMealItem): Promise<MealItem> {
    const result = await db.insert(mealItems).values([mealItem]).returning();
    return result[0];
  }

  async getMealItems(mealId: number): Promise<MealItem[]> {
    return await db.select().from(mealItems).where(eq(mealItems.mealId, mealId));
  }

  // Health metrics operations
  async getHealthMetrics(userId: number, limit: number = 30): Promise<HealthMetric[]> {
    return await db
      .select()
      .from(healthMetrics)
      .where(eq(healthMetrics.userId, userId))
      .orderBy(healthMetrics.recordedAt)
      .limit(limit);
  }

  async createHealthMetric(metric: InsertHealthMetric): Promise<HealthMetric> {
    const result = await db.insert(healthMetrics).values([metric]).returning();
    return result[0];
  }

  // Health goals operations
  async getHealthGoals(userId: number): Promise<HealthGoal[]> {
    return await db.select().from(healthGoals).where(eq(healthGoals.userId, userId));
  }

  async getHealthGoal(id: number): Promise<HealthGoal | undefined> {
    const result = await db.select().from(healthGoals).where(eq(healthGoals.id, id)).limit(1);
    return result[0];
  }

  async createHealthGoal(goal: InsertHealthGoal): Promise<HealthGoal> {
    const result = await db.insert(healthGoals).values([goal]).returning();
    return result[0];
  }

  async updateHealthGoal(id: number, goal: Partial<InsertHealthGoal>): Promise<HealthGoal | undefined> {
    const updateData: any = { ...goal };
    if (Object.keys(updateData).length > 0) {
      updateData.updatedAt = new Date();
    }
    
    const result = await db
      .update(healthGoals)
      .set(updateData)
      .where(eq(healthGoals.id, id))
      .returning();
    return result[0];
  }

  // AI recommendations operations
  async getAiRecommendations(userId: number): Promise<AiRecommendation[]> {
    return await db
      .select()
      .from(aiRecommendations)
      .where(eq(aiRecommendations.userId, userId))
      .orderBy(aiRecommendations.priority);
  }

  async createAiRecommendation(recommendation: InsertAiRecommendation): Promise<AiRecommendation> {
    const result = await db.insert(aiRecommendations).values([recommendation]).returning();
    return result[0];
  }

  async markRecommendationAsActioned(id: number): Promise<AiRecommendation | undefined> {
    const result = await db
      .update(aiRecommendations)
      .set({ isActioned: true })
      .where(eq(aiRecommendations.id, id))
      .returning();
    return result[0];
  }
}

// Export an instance of the storage
export const storage = new PostgresStorage();
