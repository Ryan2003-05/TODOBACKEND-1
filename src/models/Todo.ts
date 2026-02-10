import mongoose, { Document, Schema } from 'mongoose';

export type Priority = 'Urgente' | 'Moyenne' | 'Basse';

export interface ITodo extends Document {
  text: string;
  priority: Priority;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const todoSchema = new Schema<ITodo>(
  {
    text: {
      type: String,
      required: [true, 'Le texte est obligatoire'],
      trim: true,
      minlength: [1, 'Le texte doit contenir au moins 1 caractère']
    },
    priority: {
      type: String,
      enum: ['Urgente', 'Moyenne', 'Basse'],
      default: 'Moyenne',
      required: true
    },
    completed: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model<ITodo>('Todo', todoSchema);