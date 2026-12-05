
const checkEligibility = (student, job) => {

    const reasons = [];

    // 1. Check placement drive status
    if (job.status !== "Open") {
        reasons.push("Placement drive is closed");
    }

    // 2. Check application deadline
    if (new Date(job.deadline) <= new Date()) {
        reasons.push("Application deadline has passed");
    }

    // 3. Check academic profile
    if (!student) {
        reasons.push("Complete your academic profile first");

        return {
            eligible: false,
            reasons
        };
    }

    // 4. Check CGPA
    if (student.cgpa < job.minCGPA) {
        reasons.push(
            `Minimum CGPA required: ${job.minCGPA}. Your CGPA: ${student.cgpa}`
        );
    }

    // 5. Check 10th percentage
    if (student.tenthPercentage < job.minTenthPercentage) {
        reasons.push(
            `Minimum 10th percentage required: ${job.minTenthPercentage}%. Your percentage: ${student.tenthPercentage}%`
        );
    }

    // 6. Check 12th percentage
    if (student.twelfthPercentage < job.minTwelfthPercentage) {
        reasons.push(
            `Minimum 12th percentage required: ${job.minTwelfthPercentage}%. Your percentage: ${student.twelfthPercentage}%`
        );
    }

    // 7. Check branch
    if (!job.allowedBranches.includes(student.branch)) {
        reasons.push(
            `Your branch ${student.branch} is not eligible. Allowed branches: ${job.allowedBranches.join(", ")}`
        );
    }

    // 8. Check graduation year
    if (student.graduationYear !== job.graduationYear) {
        reasons.push(
            `Required graduation year: ${job.graduationYear}. Your graduation year: ${student.graduationYear}`
        );
    }

    // 9. Check active backlogs
    if (student.backlogs > job.maxBacklogs) {
        reasons.push(
            `Maximum allowed backlogs: ${job.maxBacklogs}. Your backlogs: ${student.backlogs}`
        );
    }

    // 10. Check required skills
    const studentSkills = student.skills.map(
        skill => skill.trim().toLowerCase()
    );

    const missingSkills = job.requiredSkills.filter(
        skill => !studentSkills.includes(
            skill.trim().toLowerCase()
        )
    );

    if (missingSkills.length > 0) {
        reasons.push(
            `Missing required skills: ${missingSkills.join(", ")}`
        );
    }

    // Final eligibility result
    return {
        eligible: reasons.length === 0,
        reasons
    };
};

module.exports = checkEligibility;
