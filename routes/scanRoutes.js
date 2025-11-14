import express from "express";
import Student from "../models/Student.js";
import Volunteer from "../models/Volunteer.js";

const router = express.Router();

async function handleVolunteer(qrData) {
  // Check if volunteer already exists
  let volunteer = await Volunteer.findOne({ name: qrData.name });

  if (!volunteer) {
    volunteer = new Volunteer({
      ...qrData,
    });

    qrData.hadEntry = true;
    await volunteer.save();
    return {
      success: true,
      message: "Volunteer registered successfully",
      volunteer,
    };
  }

  return {
    success: false,
    message: "Volunteer already registered",
    volunteer,
  };
}

router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ badgeNumber: 1 });
    res.json({ success: true, students });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});
/*
      Body Expected:
      {
          qrData: { badgeNumber: "1" },
          scanType: "entry" OR "lunch" OR "refreshment"
      }
  */

/* ============================================================
    ENTRY SCANNER  (DO NOT MODIFY — AS YOU REQUESTED)
============================================================ */
router.post("/", async (req, res) => {
  try {
    const { qrData, scanType } = req.body;
    console.log(qrData);

    if (!qrData || !qrData.badgeNumber) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid QR code" });
    }

    // Check if student already exists
    if (qrData.badgeNumber === "Volunteer") {
      const response = await handleVolunteer(qrData);
      return res.json(response);
    }
    let student = await Student.findOne({ badgeNumber: qrData.badgeNumber });

    // If first time scanning → create the student record
    if (!student) {
      student = new Student({
        ...qrData,
      });
      student.hadEntry = true;

      await student.save();
      return res.json({
        success: true,
        message: "Student registered successfully",
        student,
      });
    } else {
      return res.json({
        success: false,
        message: "Student already registered",
        student,
      });
    }
  } catch (error) {
    console.error("Scan error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

/* ============================================================
      LUNCH SCANNER  (NEW ENDPOINT)
============================================================ */
router.post("/lunch", async (req, res) => {
  try {
    const { qrData } = req.body;

    if (!qrData?.badgeNumber) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid QR data" });
    }

    if (qrData.badgeNumber === "Volunteer") {
      let volunteer = await Volunteer.findOne({ qrCodeId: qrData.qrCodeId });

      if (!volunteer)
        return res.json({
          success: false,
          message: "Volunteer not registered",
        });

      if (volunteer.hadLunch)
        return res.json({ success: false, message: "Lunch already taken" });

      volunteer.hadLunch = true;
      await volunteer.save();

      return res.json({ success: true, message: "Lunch marked", volunteer });
    }
    let student = await Student.findOne({ badgeNumber: qrData.badgeNumber });

    if (!student) {
      return res.json({ success: false, message: "Student not registered" });
    }

    if (student.hadLunch) {
      return res.json({ success: false, message: "Lunch already taken" });
    }

    student.hadLunch = true;
    await student.save();

    return res.json({
      success: true,
      message: "Lunch marked successfully",
      student,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

/* ============================================================
      REFRESHMENT SCANNER  (NEW ENDPOINT)
============================================================ */
router.post("/refreshment", async (req, res) => {
  try {
    const { qrData } = req.body;

    if (!qrData?.badgeNumber) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid QR data" });
    }
    if (qrData.badgeNumber === "Volunteer") {
      let volunteer = await Volunteer.findOne({ qrCodeId: qrData.qrCodeId });

      if (!volunteer)
        return res.json({
          success: false,
          message: "Volunteer not registered",
        });

      if (volunteer.hadLunch)
        return res.json({ success: false, message: "Lunch already taken" });

      volunteer.hadLunch = true;
      await volunteer.save();

      return res.json({ success: true, message: "Lunch marked", volunteer });
    }

    let student = await Student.findOne({ badgeNumber: qrData.badgeNumber });

    if (!student) {
      return res.json({ success: false, message: "Student not registered" });
    }

    if (student.hadRefreshment) {
      return res.json({ success: false, message: "Refreshment already taken" });
    }

    student.hadRefreshment = true;
    await student.save();

    return res.json({
      success: true,
      message: "Refreshment marked successfully",
      student,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
