const runPythonScript = require("../utils/runPythonScript");

exports.predictHazard = async (req, res) => {
    try {
        console.log("Received data:", req.body);

        const result = await runPythonScript(req.body);

        const riskLabel = result.risk_flag === 1 ? "High Risk" : "Low Risk";

        res.json({ ...result, risk_label: riskLabel });

    } catch (error) {
        console.error("Prediction Error:", error);
        res.status(500).json({ error: "Prediction failed" });
    }
};
