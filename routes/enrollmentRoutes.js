import express from "express";

import Enrollment from "../models/Enrollment.js";
import Student from "../models/Student.js";
import Course from "../models/Course.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { studentId, courseId } = req.body;

    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    const existingEnrollment = await Enrollment.findOne({
      student: studentId,
      course: courseId,
    });

    if (existingEnrollment) {
      return res.status(400).json({
        message: "Student already enrolled",
      });
    }

    if (course.enrolledCount >= course.maxSeats) {
      return res.status(400).json({
        message: "Course is full",
      });
    }

    const enrollment = await Enrollment.create({
      student: studentId,
      course: courseId,
    });

    course.enrolledCount += 1;

    await course.save();


    const populatedEnrollment = await Enrollment.findById(
      enrollment._id
    )
      .populate("student")
      .populate("course");

    res.status(201).json(populatedEnrollment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate("student")
      .populate("course");

    res.json(enrollments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;

