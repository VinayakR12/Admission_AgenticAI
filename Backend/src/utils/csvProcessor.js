// import csv from "csv-parser";
// import fs from "fs";

// export const parseStudentCSV = async (filePath, academicYear) => {
//   return new Promise((resolve, reject) => {
//     const results = [];
//     const errors = [];
//     let rowCount = 0;

//     fs.createReadStream(filePath)
//       .pipe(csv({ mapHeaders: ({ header }) => header.trim().toLowerCase() }))
//       .on("data", (data) => {
//         rowCount++;
//         if (!data.name || !data.email || !data.phone || !data.percentile || !data.department) {
//           errors.push(`Row ${rowCount}: Missing required fields`);
//           return;
//         }

//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (!emailRegex.test(data.email)) {
//           errors.push(`Row ${rowCount}: Invalid email format`);
//           return;
//         }

//         const percentile = parseFloat(data.percentile);
//         if (isNaN(percentile) || percentile < 0 || percentile > 100) {
//           errors.push(`Row ${rowCount}: Invalid percentile value`);
//           return;
//         }

//         results.push({
//           name: data.name.trim(),
//           email: data.email.trim().toLowerCase(),
//           phone: data.phone.trim(),
//           applicationId: data.applicationid || `APP${Date.now()}${rowCount}`,
//           percentile,
//           department: data.department.trim(),
//           academicYear,
//         });
//       })
//       .on("end", () => {
//         fs.unlinkSync(filePath);
//         resolve({ results, errors, rowCount });
//       })
//       .on("error", (err) => reject(err));
//   });
// };




import csv from "csv-parser";
import fs from "fs";

export const parseStudentCSV = async (filePath, academicYear) => {
  return new Promise((resolve, reject) => {
    const results = [];
    const errors = [];
    let rowCount = 0;

    fs.createReadStream(filePath)
      .pipe(csv({ mapHeaders: ({ header }) => header.trim().toLowerCase() }))
      .on("data", (data) => {
        rowCount++;

        // Required fields
        const requiredFields = [
          "name",
          "email",
          "phone",
          "ssc_percentage",
          "hsc_percentage",
          "cet_percentile",
          "preferred_department_1",
        ];

        for (const field of requiredFields) {
          if (!data[field]) {
            errors.push(`Row ${rowCount}: Missing required field '${field}'`);
            return;
          }
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
          errors.push(`Row ${rowCount}: Invalid email format`);
          return;
        }

        // Percentile & scores validation
        const cetPercentile = parseFloat(data.cet_percentile);
        const sscPercentage = parseFloat(data.ssc_percentage);
        const hscPercentage = parseFloat(data.hsc_percentage);

        if (isNaN(cetPercentile) || cetPercentile < 0 || cetPercentile > 100) {
          errors.push(`Row ${rowCount}: Invalid CET percentile`);
          return;
        }
        if (isNaN(sscPercentage) || sscPercentage < 0 || sscPercentage > 100) {
          errors.push(`Row ${rowCount}: Invalid SSC percentage`);
          return;
        }
        if (isNaN(hscPercentage) || hscPercentage < 0 || hscPercentage > 100) {
          errors.push(`Row ${rowCount}: Invalid HSC percentage`);
          return;
        }

        // Generate unique applicationId if not provided
        const applicationId = data.applicationid
          ? data.applicationid.trim()
          : `APP${Date.now()}${rowCount}`;

        // Prepare student object
        results.push({
          applicationId,
          name: data.name.trim(),
          email: data.email.trim().toLowerCase(),
          phone: data.phone.trim(),
          gender: data.gender || "Male",
          dob: data.dob ? new Date(data.dob) : null,
          category: data.category || "Open",
          nationality: data.nationality || "Indian",
          address: {
            street: data.street || "",
            city: data.city || "",
            district: data.district || "",
            state: data.state || "",
            pincode: data.pincode || "",
          },
          previousCollege: {
            name: data.previous_college_name || "",
            address: data.previous_college_address || "",
          },
          sscPercentage,
          hscPercentage,
          cetPercentile,
          jeeScore: data.jee_score ? parseFloat(data.jee_score) : null,
          boardType: data.board_type || "",
          familyIncome: data.family_income ? parseFloat(data.family_income) : null,
          parentOccupation: data.parent_occupation || "",
          preferredDepartment1: data.preferred_department_1.trim(),
          preferredDepartment2: data.preferred_department_2 || "",
          interest: data.interest || "",
          hostelRequired: data.hostel_required === "true" || false,
          transportMode: data.transport_mode || "Private",
          languagePreference: data.language_preference || "English",
          admissionYear: academicYear,
        });
      })
      .on("end", () => {
        fs.unlinkSync(filePath); // Delete temp CSV
        resolve({ results, errors, rowCount });
      })
      .on("error", (err) => reject(err));
  });
};
