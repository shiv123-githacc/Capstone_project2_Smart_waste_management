
const express = require("express");
const router = express.Router();

const WasteReport = require("../models/WasteReport");

const {
    verifyToken,
    adminOnly
} = require("../middleware/authMiddleware");


// =====================================
// 1. CREATE WASTE REPORT (USER)
// =====================================

router.post("/", verifyToken, async (req, res) => {
    try {
        const {
            area,
            landmark,
            description,
            wasteType
        } = req.body;

        if (!area || !landmark || !description || !wasteType) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        if (description.trim().length < 10) {
            return res.status(400).json({
                message: "Description must contain at least 10 characters"
            });
        }

        const newReport = new WasteReport({
            area,
            landmark,
            description,
            wasteType,
            reportedBy: req.user._id
        });

        await newReport.save();

        res.status(201).json({
            message: "Waste report submitted successfully",
            report: newReport
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create report",
            error: error.message
        });
    }
});


// =====================================
// 2. VIEW MY REPORTS (USER)
// =====================================

router.get("/myreports", verifyToken, async (req, res) => {
    try {
        const reports = await WasteReport.find({
            reportedBy: req.user._id
        }).sort({ date: -1 });

        res.status(200).json(reports);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch reports",
            error: error.message
        });
    }
});


// =====================================
// 3. EDIT MY REPORT (USER)
// Only when status is Reported
// =====================================

router.put("/:id", verifyToken, async (req, res) => {
    try {
        const report = await WasteReport.findOne({
            _id: req.params.id,
            reportedBy: req.user._id
        });

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        if (report.status !== "Reported") {
            return res.status(403).json({
                message: "You can edit only Reported reports"
            });
        }

        const allowedFields = [
            "area",
            "landmark",
            "description",
            "wasteType"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                report[field] = req.body[field];
            }
        });

        await report.save();

        res.status(200).json({
            message: "Report updated successfully",
            report
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update report",
            error: error.message
        });
    }
});


// =====================================
// 4. DELETE MY REPORT (USER)
// Only when status is Reported
// =====================================

router.delete("/:id", verifyToken, async (req, res) => {
    try {
        const report = await WasteReport.findOne({
            _id: req.params.id,
            reportedBy: req.user._id
        });

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        if (report.status !== "Reported") {
            return res.status(403).json({
                message: "You can delete only Reported reports"
            });
        }

        await WasteReport.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Report deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete report",
            error: error.message
        });
    }
});


// =====================================
// 5. VIEW ALL REPORTS (ADMIN)
// =====================================

router.get("/admin/all", verifyToken, adminOnly, async (req, res) => {
    try {
        const filter = {};

        if (req.query.status) {
            filter.status = req.query.status;
        }

        const reports = await WasteReport.find(filter)
            .populate("reportedBy", "name email")
            .sort({ date: -1 });

        res.status(200).json(reports);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch all reports",
            error: error.message
        });
    }
});


// =====================================
// 6. UPDATE REPORT STATUS (ADMIN)
// =====================================

router.patch("/:id/status", verifyToken, adminOnly, async (req, res) => {
    try {
        const { status } = req.body;

        const validStatuses = [
            "Reported",
            "In Progress",
            "Collected"
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid report status"
            });
        }

        const report = await WasteReport.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        const allowedNextStatus = {
            "Reported": "In Progress",
            "In Progress": "Collected",
            "Collected": null
        };

        if (allowedNextStatus[report.status] !== status) {
            return res.status(400).json({
                message: "Invalid status progression"
            });
        }

        report.status = status;

        await report.save();

        res.status(200).json({
            message: "Report status updated successfully",
            report
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update status",
            error: error.message
        });
    }
});


// =====================================
// 7. DELETE ANY REPORT (ADMIN)
// =====================================

router.delete("/admin/:id", verifyToken, adminOnly, async (req, res) => {
    try {
        const report = await WasteReport.findByIdAndDelete(
            req.params.id
        );

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        res.status(200).json({
            message: "Report deleted successfully by Admin"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete report",
            error: error.message
        });
    }
});


// =====================================
// 8. REPORT STATUS COUNTS (ADMIN)
// =====================================

router.get("/admin/stats", verifyToken, adminOnly, async (req, res) => {
    try {
        const reported = await WasteReport.countDocuments({
            status: "Reported"
        });

        const inProgress = await WasteReport.countDocuments({
            status: "In Progress"
        });

        const collected = await WasteReport.countDocuments({
            status: "Collected"
        });

        res.status(200).json({
            reported,
            inProgress,
            collected,
            total: reported + inProgress + collected
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch report counts",
            error: error.message
        });
    }
});

module.exports = router;
