import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IWorkout extends Document {
  userId: Types.ObjectId;
  type: string;
  duration: number;
  caloriesBurned: number;
  intensity: string;
  date: Date;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const workoutSchema = new Schema<IWorkout>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    type: {
      type: String,
      required: true,
      enum: ['cardio', 'strength', 'flexibility', 'sports', 'other']
    },
    duration: {
      type: Number,
      required: true,
      min: 0
    },
    caloriesBurned: {
      type: Number,
      required: true,
      min: 0
    },
    intensity: {
      type: String,
      required: true,
      enum: ['low', 'moderate', 'high']
    },
    date: {
      type: Date,
      required: true,
      default: Date.now
    },
    notes: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

export const Workout = mongoose.model<IWorkout>('Workout', workoutSchema);
