import { GoogleGenAI, Type } from '@google/genai';
import { TransactionType, NewTransactionData } from '../types';
import { expenseCategories, incomeCategories } from '../constants';

const transactionSchema = {
  type: Type.OBJECT,
  properties: {
    amount: {
      type: Type.NUMBER,
      description: 'The numeric value of the transaction amount.',
    },
    type: {
      type: Type.STRING,
      description: 'The type of transaction. Must be either "Income" or "Expense".',
      enum: ['Income', 'Expense'],
    },
    category: {
      type: Type.STRING,
      description: `The category of the transaction. For an expense, choose the most fitting from: ${expenseCategories.join(', ')}. For income, choose from: ${incomeCategories.join(', ')}. If unsure, use 'Other'.`,
    },
    note: {
      type: Type.STRING,
      description: 'A brief note or description for the transaction, derived from the input text.',
    },
  },
  required: ['amount', 'type', 'category', 'note'],
};

export const parseTransactionFromText = async (text: string): Promise<NewTransactionData | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    // Fix: Refactored prompt to use systemInstruction for better practice with Gemini API.
    const systemInstruction = `You are an intelligent financial assistant for a budget tracking app called "LifeOS Companion".
Your task is to analyze the user's text and extract transaction details.
The currency is Kenyan Shillings (Ksh), but you should ONLY extract the numeric amount.
Based on the user's text, determine the amount, type (Income or Expense), an appropriate category, and a brief note.
Please provide the extracted information in a structured JSON format according to the schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: text,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: transactionSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);

    if (
      typeof parsedData.amount === 'number' &&
      (parsedData.type === TransactionType.INCOME || parsedData.type === TransactionType.EXPENSE) &&
      typeof parsedData.category === 'string' &&
      typeof parsedData.note === 'string'
    ) {
      return {
        amount: parsedData.amount,
        type: parsedData.type as TransactionType,
        category: parsedData.category,
        note: parsedData.note,
      };
    }
    console.warn('Parsed data from AI did not match expected structure:', parsedData);
    return null;
  } catch (error) {
    console.error("Error parsing transaction with Gemini:", error);
    return null;
  }
};
