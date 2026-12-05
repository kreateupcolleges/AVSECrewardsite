
import { BatchConfig } from './types';

/**
 * ============================================================================
 *  INSTITUTION CONFIGURATION
 *  Update this section to customize the portal for your college.
 * ============================================================================
 */
export const INSTITUTION_CONFIG = {
  // Display Name appearing in the Header
  name: "AVSEC Reward Points Site", 
  
  // URL to the college logo (Direct link to image)
logoUrl: "https://lh3.googleusercontent.com/d/1HAi70zVEf7sfLXk4H8W7uPF_rbHMmqC9=w500"
};

/**
 *  ADMIN AUTHENTICATION SHEET
 *  Sheet containing columns: Email Address, Password, Name, Department
 */
export const ADMIN_AUTH_CONFIG = {
  id: "1rMnQAaMMdXn_5GJtISZTQpNrLhxv29M61fbpfvu25UE",
  name: "Admin_Credentials"
};

/**
 *  ELITE STUDENT AUTHENTICATION SHEET
 *  Sheet containing columns: Email Address, Name, Register No, Department, Password
 */
export const ELITE_AUTH_CONFIG = {
  id: "1qSul-NDwYgOALPDWVulLb2p0bn3XJYCcug010aQXxa4",
  name: "AVS_ELITE_STUDENTS_LIST" 
};


/**
 * ============================================================================
 *  ACADEMIC DATA CONFIGURATION
 *  Manage Sheets, Batches, and Subject Definitions here.
 * ============================================================================
 */

export const BATCHES: BatchConfig[] = [
// --------------------------------------------------------------------------
  // BATCH 1: 2026 - 2030 (1st Year)
  // --------------------------------------------------------------------------
  
{
  id: 'batch-2026-2030',
  label: 'Batch 2026 - 2030 (1st Year)',

  semesters: {
    "1": {
      label: "Semester 1",
      internals: ["IP1"],

      rewardSheets: {
        IP1: {
          id: "19Npz85VHe5RZI2gpjtkmvifAwZBXYLODEz2ONM9qRGA",
          name: "AVS_2026-2030_All_S1_IP1_RewardSplit"
        }
      },

      internalMarksSheets: {
        IP1: {
         /* "CSE": {
            id: "1vyc5-jkDZ7ea8ybv0gdo7txkMAyI3Nb3uUYtcAHUs", name: "CSE"
          },
          "AI&DS": {
            id: "1qunpBSRmyWbMxn-jarQZRnJ7Zy-EL0Rj7j27wo8ss",
            name: "AI&DS"
          },
          "EEE": {
            id: "1NYFErX98ikEsH05sgRO3dPAufl2qvBLj5qy3n5zKnI",
            name: "EEE"
          },
          "ECE": {
            id: "1VlbknsYCsEW0MKV105yFFyXy8cSW76NNPXe-F_gNWQ",
            name: "ECE"
          },
          "CIVIL": {
            id: "1L1G2RVigYQUVX9_PRMYy4fI82laiSu4hu-XJY1CCLc",
            name: "CIVIL"
          },
          "BME": {
            id: "1gwiwgm6uokaJx0LGUpawa9hgYzyTTCvUV-v-wpvyg",
            name: "BME"
          },
          "IT": {
            id: "1b_Sz2usYaKkFmBUULwbjmCEyDt0eCWLvwb5RxVVfhU",
            name: "IT"
          },
          "MECH": {
            id: "1Bc97zFS-zPrbMipCw4IhwQE5S0RKOrrBHw0PjvtgM",
            name: "MECH"
          }*/
        }
      },

      subjectConfig: {
        defaultMaxMarks: {
          Theory: 20,
          Lab: 20,
          "Lab+Theory": 20
        },

        departments: {
         /* "CSE": [
            { code: "CS3591", type: "Lab+Theory", maxMarks: 20 },
            { code: "CB3491", type: "Theory", maxMarks: 20 },
            { code: "CS3501", type: "Lab+Theory", maxMarks: 20 },
            { code: "CCS341", type: "Lab+Theory", maxMarks: 20 },
            { code: "CS3551", type: "Theory", maxMarks: 20 },
            { code: "CCS375", type: "Lab+Theory", maxMarks: 20 },
            { code: "MX3084", type: "Theory", maxMarks: 20 }
          ],

          "BME": [
            { code: "BM3591", type: "Theory", maxMarks: 20 },
            { code: "BM3551", type: "Theory", maxMarks: 20 },
            { code: "CBM333", type: "Theory", maxMarks: 20 },
            { code: "CBM351", type: "Theory", maxMarks: 20 },
            { code: "CBM342", type: "Theory", maxMarks: 20 },
            { code: "BM3561", type: "Lab", maxMarks: 20 },
            { code: "BM3562", type: "Lab", maxMarks: 20 }
          ],

          "AI&DS": [
            { code: "AD3501", type: "Theory", maxMarks: 20 },
            { code: "CS3351", type: "Theory", maxMarks: 20 },
            { code: "CCS366", type: "Lab+Theory", maxMarks: 20 },
            { code: "CCS335", type: "Lab+Theory", maxMarks: 20 },
            { code: "CCS334", type: "Lab+Theory", maxMarks: 20 },
            { code: "CW3551", type: "Lab+Theory", maxMarks: 20 },
            { code: "AD3551", type: "Lab", maxMarks: 20 }
          ],

          "IT": [
            { code: "CS3591", type: "Lab+Theory", maxMarks: 20 },
            { code: "IT3501", type: "Theory", maxMarks: 20 },
            { code: "CS3551", type: "Theory", maxMarks: 20 },
            { code: "CS3691", type: "Lab+Theory", maxMarks: 20 },
            { code: "CCS335", type: "Lab+Theory", maxMarks: 20 },
            { code: "CCS346", type: "Lab+Theory", maxMarks: 20 },
            { code: "MX3084", type: "Theory", maxMarks: 20 },
            { code: "IT3511", type: "Lab", maxMarks: 20 }
          ],

          "EEE": [
            { code: "EE3501", type: "Theory", maxMarks: 20 },
            { code: "EE3591", type: "Theory", maxMarks: 20 },
            { code: "EE3503", type: "Theory", maxMarks: 20 },
            { code: "EE3006", type: "Theory", maxMarks: 20 },
            { code: "EE3022", type: "Lab+Theory", maxMarks: 20 },
            { code: "EE3009", type: "Lab+Theory", maxMarks: 20 },
            { code: "EE3511", type: "Lab", maxMarks: 20 },
            { code: "EE3512", type: "Lab", maxMarks: 20 }
          ],

          "ECE": [
            { code: "EC3552", type: "Theory", maxMarks: 20 },
            { code: "CEC366", type: "Theory", maxMarks: 20 },
            { code: "EC3551", type: "Theory", maxMarks: 20 },
            { code: "MX3084", type: "Theory", maxMarks: 20 },
            { code: "EC3561", type: "Lab", maxMarks: 20 }
          ],

          "CIVIL": [
            { code: "CE3501", type: "Theory", maxMarks: 20 },
            { code: "CE3502", type: "Theory", maxMarks: 20 },
            { code: "CE3503", type: "Theory", maxMarks: 20 },
            { code: "CE3003", type: "Theory", maxMarks: 20 },
            { code: "CE3011", type: "Lab", maxMarks: 20 },
            { code: "CE3016", type: "Theory", maxMarks: 20 },
            { code: "MX3084", type: "Theory", maxMarks: 20 },
            { code: "CE3511", type: "Lab", maxMarks: 20 },
            { code: "CE3512", type: "Lab", maxMarks: 20 }
          ],

          "MECH": [
            { code: "ME3691", type: "Theory", maxMarks: 20 },
            { code: "CME389", type: "Theory", maxMarks: 20 },
            { code: "CME340", type: "Theory", maxMarks: 20 },
            { code: "CME380", type: "Theory", maxMarks: 20 },
            { code: "CME364", type: "Theory", maxMarks: 20 },
            { code: "OCS351", type: "Theory", maxMarks: 20 },
            { code: "ME3682", type: "Lab", maxMarks: 20 },
            { code: "ME3681", type: "Lab", maxMarks: 20 }
          ] */
        }
      }
    }
  }
},

  // --------------------------------------------------------------------------
  // BATCH 2: 2025 - 2029 (2nd Year)
  // --------------------------------------------------------------------------
  {
    id: 'batch-2025-2029',
    label: 'Batch 2025 - 2029 (2nd Year)',
    semesters: {
      "1": { 
        label: "Semester 3", 
        internals: ["IP1"],
        
      
        rewardSheets: {
          IP1: { id: "1Ee5ZOB9IVbXIKyfkFxA0Epow3E4iHSIVOtvsZ4Prc90", name: "AVS_2025-2029_All_S3_IP1_RewardSplit" }
        },
        
        internalMarksSheets: {
          IP1: {
             "MECH": {
      id: "17GlkNVbiqDTf747SNx8miLrxNzV2ejlLfeeEXZOX3SM",
      name: "MECH"
    },
    "ECE": {
      id: "10SHwc3_Mr7c3gnQr-dstkupzyDo69QJosFL6TcpVN-c",
      name: "ECE"
    },
    "AI&ML": {
      id: "1fwj_Na0P8nQDEj1E-Xkv6rMxoTXIdj16iZX_yBcTaaY",
      name: "AI&ML"
    },
    "CIVIL": {
      id: "17WJRVh7Vf5aMDpjplaEwFdVUuv5GCWjzKgw3PkbomCs",
      name: "CIVIL"
    },
    "EEE": {
      id: "1_BRRv-gotIVTTAVj2F_JE0lF4oQlLHDy3dIYKgy0KT4",
      name: "EEE"
    },
    "CSE": {
      id: "1zipzizC_WftsBhJeUOTnn1QqHPl4NQ0_yqmLc1PFx5M",
      name: "CSE"
    },
    "IT": {
      id: "1utpuz0leoFNLNzl2O21rUFImYxipI5GPHt7kktuVmog",
      name: "IT"
    },
    "BME": {
      id: "1vb7rBtXYRlROQ4vlKAa0CRJORt4H3GNZKE1bOVFaqws",
      name: "BME"
    },
    "AI&DS": {
      id: "1u2od-FQpTQSXnwrA7cvJ2LrQHNEOLlTj_-LGwvmjEoI",
      name: "AI&DS"
    }
          }
        },

        subjectConfig: {
          defaultMaxMarks: {
            Theory: 20,
            Lab: 20,
            "Lab+Theory": 20
          },
          departments: {
 "MECH": [
    { code: "CS25C16", type: "Theory", maxMarks: 20 },
    { code: "ME25C09", type: "Theory", maxMarks: 20 },
    { code: "CE25C12", type: "Theory", maxMarks: 20 },
    { code: "ME25401", type: "Theory", maxMarks: 20 },
    { code: "ME25402", type: "Theory", maxMarks: 20 },
    { code: "ME25C10", type: "Theory", maxMarks: 20 },
    { code: "EN25C04", type: "Lab", maxMarks: 20 }
  ],

  "BME": [
    { code: "BM25C04", type: "Theory", maxMarks: 20 },
    { code: "BM25C05", type: "Lab+Theory", maxMarks: 20 },
    { code: "BM25C03", type: "Theory", maxMarks: 20 },
    { code: "BM25C06", type: "Lab+Theory", maxMarks: 20 },
    { code: "BM25C07", type: "Lab", maxMarks: 20 },
    { code: "EN25C03", type: "Lab", maxMarks: 20 }
  ],

  "CIVIL": [
    { code: "MA25C09", type: "Theory", maxMarks: 20 },
    { code: "CE25C02", type: "Theory", maxMarks: 20 },
    { code: "AG25C01", type: "Theory", maxMarks: 20 },
    { code: "CE25C03", type: "Theory", maxMarks: 20 },
    { code: "CE25302", type: "Lab", maxMarks: 20 },
    { code: "CE25C04", type: "Lab", maxMarks: 20 },
    { code: "EN25C03", type: "Lab", maxMarks: 20 }
  ],

  "AI&DS": [
    { code: "MA25C14", type: "Theory", maxMarks: 20 },
    { code: "CS25C08", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS25C09", type: "Lab+Theory", maxMarks: 20 },
    { code: "AD25C01", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS25C11", type: "Lab+Theory", maxMarks: 20 },
    { code: "AD25S01", type: "Lab", maxMarks: 20 },
    { code: "EN25C03", type: "Lab", maxMarks: 20 }
  ],

  "CSE": [
    { code: "MA25C08", type: "Theory", maxMarks: 20 },
    { code: "CS25C10", type: "Theory", maxMarks: 20 },
    { code: "CS25C08", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS25C09", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS25C11", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS25S01", type: "Lab", maxMarks: 20 },
    { code: "EN25C03", type: "Lab", maxMarks: 20 }
  ],

  "ECE": [
    { code: "EC25C07", type: "Theory", maxMarks: 20 },
    { code: "EC25C06", type: "Theory", maxMarks: 20 },
    { code: "EC25C05", type: "Theory", maxMarks: 20 },
    { code: "EC25C04", type: "Theory", maxMarks: 20 },
    { code: "MA25C11", type: "Theory", maxMarks: 20 },
    { code: "EC25C09", type: "Lab", maxMarks: 20 },
    { code: "EN25C03", type: "Lab", maxMarks: 20 },
    { code: "EC25C08", type: "Lab", maxMarks: 20 }
  ],

  "EEE": [
    { code: "MA25C10", type: "Theory", maxMarks: 20 },
    { code: "EE25C10", type: "Theory", maxMarks: 20 },
    { code: "EE25301", type: "Theory", maxMarks: 20 },
    { code: "EE25302", type: "Theory", maxMarks: 20 },
    { code: "EE25C05", type: "Theory", maxMarks: 20 },
    { code: "EE25303", type: "Lab", maxMarks: 20 },
    { code: "EE25C06", type: "Lab", maxMarks: 20 },
    { code: "EN25C03", type: "Lab", maxMarks: 20 }
  ],

  "IT": [
    { code: "MA25C08", type: "Theory", maxMarks: 20 },
    { code: "CW25201", type: "Theory", maxMarks: 20 },
    { code: "CS25C08", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS25C07", type: "Lab+Theory", maxMarks: 20 },
    { code: "IT25301", type: "Lab+Theory", maxMarks: 20 },
    { code: "IT25S01", type: "Lab+Theory", maxMarks: 20 },
    { code: "EN25C03", type: "Lab", maxMarks: 20 }
  ],

  "AI&ML": [
    { code: "MA25C08", type: "Theory", maxMarks: 20 },
    { code: "CS25C10", type: "Theory", maxMarks: 20 },
    { code: "CS25C08", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS25C09", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS25C11", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS25S01", type: "Lab", maxMarks: 20 },
    { code: "EN25C03", type: "Lab", maxMarks: 20 }
  ]
      
          }
        }
      },

        // --- END SEMESTER 1 ---
              // ============================================================
      // SEMESTER 2 (NEW — SAMPLE DATA, CHANGE SHEET IDs)
      // ============================================================

      "2": {

        label: "Semester 2",

        internals: ["IP1"],

 rewardSheets: {
  IP1: {
    id: "1W0revb6JjZqYHGvKBykvX7GyDx32fJFL72hNrXH5HD0",
    name: "AVS_2025-2029_All_S2_IP1_RewardSplit"
  },

},

internalMarksSheets: {
  IP1: {
    "AI&ML": {
      id: "1MmP_uwNpzLQdcefau2Gi90H6TunIb91QAJfLtv-znzM",
      name: "AI&ML"
    },
    "CSE": {
      id: "1b0yCrYskT01B8a1uIyDIAc6AWqILV-0m5e846RENtrs",
      name: "CSE"
    },
    "AI&DS": {
      id: "1Sr-cXu0NObfhD_AtKAjk0cdLIMZah1WvD6QAoVRCGLE",
      name: "AI&DS"
    },
    "BME": {
      id: "1ydFoERh8XFsQOU2Qi6eV_FdRsdsc3d0z8jI50bF1dFo",
      name: "BME"
    },
    "IT": {
      id: "1nj1h-G64fqSkVd4Lr7W9IgOnqWYyplUbXjcyjaAVJ4U",
      name: "IT"
    },
    "EEE": {
      id: "1ExmZQk28k0jsl8lH6IRBSOXkCFuKANCcI-OPPu6q28I",
      name: "EEE"
    },
    "CIVIL": {
      id: "1FyFi84YSKHGHHxBE0rEd_LhCJWeNcwXj3VXSd3QK-SI",
      name: "CIVIL"
    },
    "ECE": {
      id: "117ObwLKacCAweRJc-cW8bGDXKyvvT8vPnW58ypklg4M",
      name: "ECE"
    },
    "MECH": {
      id: "14A33H7s8SNZgjRnfvgESCrAzK6K7R-4puQbaAlgQTzw",
      name: "MECH"
    }
    
  }
},




       subjectConfig: {

         defaultMaxMarks: {
           Theory: 20,
           Lab: 20,
          "Lab+Theory": 20
        },

         departments: {

        "MECH": [
    { code: "UC25H02", type: "Theory", maxMarks: 20 },
    { code: "EN25C02", type: "Lab+Theory", maxMarks: 20 },
    { code: "MA25C02", type: "Theory", maxMarks: 20 },
    { code: "PH25C05", type: "Theory", maxMarks: 20 },
    { code: "CY25C03", type: "Theory", maxMarks: 20 },
    { code: "ME25C02", type: "Theory", maxMarks: 20 },
    { code: "EE25C01", type: "Theory", maxMarks: 20 },
    { code: "ME25C05", type: "Lab", maxMarks: 20 }
  ],

  "BME": [
    { code: "UC25H02", type: "Theory", maxMarks: 20 },
    { code: "EN25C02", type: "Lab+Theory", maxMarks: 20 },
    { code: "MA25C02", type: "Theory", maxMarks: 20 },
    { code: "ME25C02", type: "Theory", maxMarks: 20 },
    { code: "PH25C07", type: "Theory", maxMarks: 20 },
    { code: "BM25C01", type: "Lab+Theory", maxMarks: 20 },
    { code: "BM25C02", type: "Lab+Theory", maxMarks: 20 },
    { code: "ME25C05", type: "Lab", maxMarks: 20 }
  ],

  "CIVIL": [
    { code: "UC25H02", type: "Theory", maxMarks: 20 },
    { code: "EN25C02", type: "Lab+Theory", maxMarks: 20 },
    { code: "MA25C02", type: "Theory", maxMarks: 20 },
    { code: "PH25C02", type: "Theory", maxMarks: 20 },
    { code: "CY25C02", type: "Theory", maxMarks: 20 },
    { code: "ME25C02", type: "Theory", maxMarks: 20 },
    { code: "CE25201", type: "Theory", maxMarks: 20 },
    { code: "EE25C01", type: "Theory", maxMarks: 20 },
    { code: "ME25C05", type: "Lab", maxMarks: 20 }
  ],

  "AI&DS": [
    { code: "UC25H02", type: "Theory", maxMarks: 20 },
    { code: "EN25C02", type: "Lab+Theory", maxMarks: 20 },
    { code: "MA25C02", type: "Theory", maxMarks: 20 },
    { code: "PH25C03", type: "Theory", maxMarks: 20 },
    { code: "EE25C01", type: "Theory", maxMarks: 20 },
    { code: "CS25C06", type: "Theory", maxMarks: 20 },
    { code: "AD25201", type: "Lab+Theory", maxMarks: 20 },
    { code: "ME25C05", type: "Lab", maxMarks: 20 }
  ],

  "CSE": [
    { code: "UC25H02", type: "Theory", maxMarks: 20 },
    { code: "EN25C02", type: "Lab+Theory", maxMarks: 20 },
    { code: "MA25C02", type: "Theory", maxMarks: 20 },
    { code: "PH25C03", type: "Theory", maxMarks: 20 },
    { code: "EE25C01", type: "Theory", maxMarks: 20 },
    { code: "CS25C06", type: "Theory", maxMarks: 20 },
    { code: "CS25C07", type: "Lab+Theory", maxMarks: 20 },
    { code: "ME25C05", type: "Lab", maxMarks: 20 }
  ],

  "ECE": [
    { code: "UC25H02", type: "Theory", maxMarks: 20 },
    { code: "EN25C02", type: "Lab+Theory", maxMarks: 20 },
    { code: "MA25C02", type: "Theory", maxMarks: 20 },
    { code: "EC25C01", type: "Theory", maxMarks: 20 },
    { code: "EC25C02", type: "Theory", maxMarks: 20 },
    { code: "EC25C03", type: "Lab", maxMarks: 20 },
    { code: "CS25C05", type: "Lab+Theory", maxMarks: 20 },
    { code: "ME25C05", type: "Lab", maxMarks: 20 }
  ],

  "EEE": [
    { code: "UC25H02", type: "Theory", maxMarks: 20 },
    { code: "EN25C02", type: "Lab+Theory", maxMarks: 20 },
    { code: "MA25C03", type: "Theory", maxMarks: 20 },
    { code: "PH25C04", type: "Theory", maxMarks: 20 },
    { code: "ME25C01", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS25C04", type: "Lab+Theory", maxMarks: 20 },
    { code: "ME25C05", type: "Lab", maxMarks: 20 },
    { code: "GE25C01", type: "Theory", maxMarks: 20 }
  ],

  "IT": [
    { code: "UC25H02", type: "Theory", maxMarks: 20 },
    { code: "EN25C02", type: "Lab+Theory", maxMarks: 20 },
    { code: "MA25C02", type: "Theory", maxMarks: 20 },
    { code: "PH25C02", type: "Theory", maxMarks: 20 },
    { code: "EE25C01", type: "Theory", maxMarks: 20 },
    { code: "IT25201", type: "Lab+Theory", maxMarks: 20 },
    { code: "IT25202", type: "Lab+Theory", maxMarks: 20 },
    { code: "ME25C05", type: "Lab", maxMarks: 20 }
  ],

  "AI&ML": [
    { code: "UC25H02", type: "Theory", maxMarks: 20 },
    { code: "EN25C02", type: "Lab+Theory", maxMarks: 20 },
    { code: "MA25C02", type: "Theory", maxMarks: 20 },
    { code: "PH25C03", type: "Theory", maxMarks: 20 },
    { code: "EE25C01", type: "Theory", maxMarks: 20 },
    { code: "CS25C06", type: "Theory", maxMarks: 20 },
    { code: "CS25C07", type: "Lab+Theory", maxMarks: 20 },
    { code: "ME25C05", type: "Lab", maxMarks: 20 }
  ]
          }
       }
}
    }
  },

     


  // ============================================================================
  //  INSTRUCTIONS FOR ADDING A NEW BATCH
  //  1. Copy the entire block below (starting from { id: 'batch-2024-2027', ... }).
  //  2. Paste it at the top or bottom of the BATCHES array.
  //  3. Update the 'id' (must be unique) and 'label'.
  //  4. Define the 'semesters' relevant for that batch (e.g., Semester 3, 4).
  //  5. Update the Sheet IDs and Subject Configs for that specific batch.
  // ============================================================================

  // --------------------------------------------------------------------------
  // BATCH 3: 2024 - 2027 (3rd Year) - DUMMY DATA EXAMPLE
  // --------------------------------------------------------------------------
  {
    id: 'batch-2024-2028',
    label: 'Batch 2024 - 2028 (3rd Year)',
    semesters: {
      "1": { 
        label: "Semester 5", 
        internals: ["IP1"],
        
        // Reward Sheets for 2nd Year (using dummy IDs from 1st year for demo)
        rewardSheets: {
          "IP1": { id: "1Jj_tiCcIlXWoSbta4LoPiSHe-c4wD0B0IfG8ftaxDWI", name: "AVS_2024-2028_All_S5_IP1_RewardSplit" },
          // "IP2": { id: "1cJc1Vc2PSR4jUnjzHA", name: "RCS_1styear_IP2_RewardsSplit" }
        },
        
        // Internal Marks for 3rd Year
       internalMarksSheets: {
        IP1: {
          "CSE": {
            id: "1vyc5-jkDZ7ea8ybv0gdo7GRtxkMAyI3Nb3uUYtcAHUs",
            name: "CSE"
          },
          "AI&DS": {
            id: "1qunpBSRmyWbMxn-jarQZR45nJ7Zy-EL0Rj7j27wo8ss",
            name: "AI&DS"
          },
          "EEE": {
            id: "1NYFErX98ikEsH05sgRO3YdPAufl2qvBLj5qy3n5zKnI",
            name: "EEE"
          },
          "ECE": {
            id: "1VlbknsYCsEW0MKV105NyFFyXy8cSW76NNPXe-F_gNWQ",
            name: "ECE"
          },
          "CIVIL": {
            id: "1L1G2RVigYQUVX9_PRM-Yy4fI82laiSu4hu-XJY1CCLc",
            name: "CIVIL"
          },
          "BME": {
            id: "1gwiwgm6uokaJx0LGUpawa9hK6gYzyTTCvUV-v-wpvyg",
            name: "BME"
          },
          "IT": {
            id: "1b_Sz2usYaKkFmBUULwbjmCEyfDt0eCWLvwb5RxVVfhU",
            name: "IT"
          },
          "MECH": {
            id: "1Bc97zFS-zPrbMipCw4IhwQE5S0RfdKOrrBHw0PjvtgM",
            name: "MECH"
          }
        }
      },

        // Subjects for 2nd Year, Semester 3
        subjectConfig: {
          defaultMaxMarks: {
            Theory: 20,
            Lab: 20,
            "Lab+Theory": 20
          },
       departments: {
          "CSE": [
            { code: "CS3591", type: "Lab+Theory", maxMarks: 20 },
            { code: "CB3491", type: "Theory", maxMarks: 20 },
            { code: "CS3501", type: "Lab+Theory", maxMarks: 20 },
            { code: "CCS341", type: "Lab+Theory", maxMarks: 20 },
            { code: "CS3551", type: "Theory", maxMarks: 20 },
            { code: "CCS375", type: "Lab+Theory", maxMarks: 20 },
            { code: "MX3084", type: "Theory", maxMarks: 20 }
          ],

          "BME": [
            { code: "BM3591", type: "Theory", maxMarks: 20 },
            { code: "BM3551", type: "Theory", maxMarks: 20 },
            { code: "CBM333", type: "Theory", maxMarks: 20 },
            { code: "CBM351", type: "Theory", maxMarks: 20 },
            { code: "CBM342", type: "Theory", maxMarks: 20 },
            { code: "BM3561", type: "Lab", maxMarks: 20 },
            { code: "BM3562", type: "Lab", maxMarks: 20 }
          ],

          "AI&DS": [
            { code: "AD3501", type: "Theory", maxMarks: 20 },
            { code: "CS3351", type: "Theory", maxMarks: 20 },
            { code: "CCS366", type: "Lab+Theory", maxMarks: 20 },
            { code: "CCS335", type: "Lab+Theory", maxMarks: 20 },
            { code: "CCS334", type: "Lab+Theory", maxMarks: 20 },
            { code: "CW3551", type: "Lab+Theory", maxMarks: 20 },
            { code: "AD3551", type: "Lab", maxMarks: 20 }
          ],

          "IT": [
            { code: "CS3591", type: "Lab+Theory", maxMarks: 20 },
            { code: "IT3501", type: "Theory", maxMarks: 20 },
            { code: "CS3551", type: "Theory", maxMarks: 20 },
            { code: "CS3691", type: "Lab+Theory", maxMarks: 20 },
            { code: "CCS335", type: "Lab+Theory", maxMarks: 20 },
            { code: "CCS346", type: "Lab+Theory", maxMarks: 20 },
            { code: "MX3084", type: "Theory", maxMarks: 20 },
            { code: "IT3511", type: "Lab", maxMarks: 20 }
          ],

          "EEE": [
            { code: "EE3501", type: "Theory", maxMarks: 20 },
            { code: "EE3591", type: "Theory", maxMarks: 20 },
            { code: "EE3503", type: "Theory", maxMarks: 20 },
            { code: "EE3006", type: "Theory", maxMarks: 20 },
            { code: "EE3022", type: "Lab+Theory", maxMarks: 20 },
            { code: "EE3009", type: "Lab+Theory", maxMarks: 20 },
            { code: "EE3511", type: "Lab", maxMarks: 20 },
            { code: "EE3512", type: "Lab", maxMarks: 20 }
          ],

          "ECE": [
            { code: "EC3552", type: "Theory", maxMarks: 20 },
            { code: "CEC366", type: "Theory", maxMarks: 20 },
            { code: "EC3551", type: "Theory", maxMarks: 20 },
            { code: "MX3084", type: "Theory", maxMarks: 20 },
            { code: "EC3561", type: "Lab", maxMarks: 20 }
          ],

          "CIVIL": [
            { code: "CE3501", type: "Theory", maxMarks: 20 },
            { code: "CE3502", type: "Theory", maxMarks: 20 },
            { code: "CE3503", type: "Theory", maxMarks: 20 },
            { code: "CE3003", type: "Theory", maxMarks: 20 },
            { code: "CE3011", type: "Lab", maxMarks: 20 },
            { code: "CE3016", type: "Theory", maxMarks: 20 },
            { code: "MX3084", type: "Theory", maxMarks: 20 },
            { code: "CE3511", type: "Lab", maxMarks: 20 },
            { code: "CE3512", type: "Lab", maxMarks: 20 }
          ],

          "MECH": [
            { code: "ME3691", type: "Theory", maxMarks: 20 },
            { code: "CME389", type: "Theory", maxMarks: 20 },
            { code: "CME340", type: "Theory", maxMarks: 20 },
            { code: "CME380", type: "Theory", maxMarks: 20 },
            { code: "CME364", type: "Theory", maxMarks: 20 },
            { code: "OCS351", type: "Theory", maxMarks: 20 },
            { code: "ME3682", type: "Lab", maxMarks: 20 },
            { code: "ME3681", type: "Lab", maxMarks: 20 }
          ]
        }
        }
     },
    "2": { 
        label: "Semester 4", 
        internals: ["IP1"],
        
        // Reward Sheets for 2nd Year (using dummy IDs from 1st year for demo)
        rewardSheets: {
          "IP1": { id: "1KJXzVhNVbrz9_2CuKS5-px-NmKVTMCFPF09TuZRMogg", name: "AVS_2024-2028_All_S4_IP1_RewardSplit" },
          // "IP2": { id: "1cJc1Vc2PSR4jUnjzHA", name: "RCS_1styear_IP2_RewardsSplit" }
        },
        
        // Internal Marks for 2nd Year
        internalMarksSheets: {
          IP1: {
              "MECH": { id: "17ZOzCvPve7FwkfedX9Mc2NIIFirEpWbqB2JEQs2MzFk", name: "MECH" },
              "BME": { id: "1usztgxeLA80WvG66c__R9shytxSXSr6IdsyE5e4edaQ", name: "BME" },
              "CIVIL ENGINEERING": { id: "1WqpUIh5sbbM0S8cvIbYf4aQe-9ic8t3LNT15lIpeOdI", name: "CIVIL ENGINEERING" },
              "AI&DS": { id: "17ZOzCvPve7FwkfedX9Mc2NIIFirEpWbqB2JEQs2MzFk", name: "AI&DS" },
             "CSE": { id: "14tAZVlviH1y7CzynjqkDeI1Wex6o80rUPfFnF7rog-k", name: "CSE" },
              "ECE": { id: "193xlpfKDF7_yDlPcJ_nr6gtWQhWBOb4liTaOmxEr0hI", name: "ECE" },
              "EEE": { id: "1-8gCkbQN-wmxr1NvWunfEW65JJw7UiJY8Mz9z4RyDCo", name: "EEE" },
              "IT": { id: "19mEAWIR_6hppQlAcgjgGLgy9vKfmOT0igAor8k_14YY", name: "IT" }
          }
        },

        // Subjects for 2nd Year, Semester 3
        subjectConfig: {
          defaultMaxMarks: {
            Theory: 20,
            Lab: 20,
            "Lab+Theory": 20
          },
          departments: {
 "BME": [
    { code: "MA3355", type: "Theory", maxMarks: 20 },
    { code: "BM3491", type: "Theory", maxMarks: 20 },
    { code: "BM3402", type: "Theory", maxMarks: 20 },
    { code: "BM3451", type: "Theory", maxMarks: 20 },
    { code: "BM3401", type: "Lab+Theory", maxMarks: 20 },
    { code: "GE3451", type: "Theory", maxMarks: 20 },
    { code: "BM3411", type: "Lab", maxMarks: 20 },
    { code: "BM3412", type: "Lab", maxMarks: 20 }
  ],

  "ECE": [
    { code: "EC3451", type: "Theory", maxMarks: 20 },
    { code: "EC3461", type: "Theory", maxMarks: 20 },
    { code: "EC3492", type: "Lab+Theory", maxMarks: 20 },
    { code: "EC3401", type: "Theory", maxMarks: 20 },
    { code: "EC3452", type: "Theory", maxMarks: 20 },
    { code: "GE3451", type: "Theory", maxMarks: 20 },
    { code: "EC3462", type: "Lab", maxMarks: 20 },
    { code: "EC3461", type: "Lab", maxMarks: 20 }
  ],

  "CSE": [
    { code: "CS3452", type: "Theory", maxMarks: 20 },
    { code: "CS3491", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS3492", type: "Theory", maxMarks: 20 },
    { code: "CS3401", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS3451", type: "Lab+Theory", maxMarks: 20 },
    { code: "GE3451", type: "Theory", maxMarks: 20 },
    { code: "CS3461", type: "Lab", maxMarks: 20 },
    { code: "CS3481", type: "Lab", maxMarks: 20 }
  ],

  "AI&DS": [
    { code: "CS3591", type: "Lab+Theory", maxMarks: 20 },
    { code: "AL3452", type: "Lab+Theory", maxMarks: 20 },
    { code: "AL3451", type: "Theory", maxMarks: 20 },
    { code: "AD3491", type: "Theory", maxMarks: 20 },
    { code: "MA3391", type: "Theory", maxMarks: 20 },
    { code: "GE3451", type: "Theory", maxMarks: 20 },
    { code: "AD3411", type: "Lab", maxMarks: 20 },
    { code: "AL3461", type: "Lab", maxMarks: 20 }
  ],

  "CIVIL ENGINEERING": [
    { code: "CE3401", type: "Theory", maxMarks: 20 },
    { code: "CE3402", type: "Theory", maxMarks: 20 },
    { code: "CE3403", type: "Theory", maxMarks: 20 },
    { code: "CE3404", type: "Theory", maxMarks: 20 },
    { code: "CE3405", type: "Theory", maxMarks: 20 },
    { code: "GE3451", type: "Theory", maxMarks: 20 },
    { code: "CE3411", type: "Lab", maxMarks: 20 },
    { code: "CE3412", type: "Lab", maxMarks: 20 },
    { code: "CE3413", type: "Lab", maxMarks: 20 }
  ],

  "EEE": [
    { code: "GE3451", type: "Theory", maxMarks: 20 },
    { code: "EE3401", type: "Theory", maxMarks: 20 },
    { code: "EE3402", type: "Theory", maxMarks: 20 },
    { code: "EE3403", type: "Theory", maxMarks: 20 },
    { code: "EE3404", type: "Theory", maxMarks: 20 },
    { code: "EE3405", type: "Theory", maxMarks: 20 },
    { code: "EE3411", type: "Lab", maxMarks: 20 },
    { code: "EE3412", type: "Lab", maxMarks: 20 },
    { code: "EE3413", type: "Lab", maxMarks: 20 }
  ],

  "IT": [
    { code: "CS3452", type: "Theory", maxMarks: 20 },
    { code: "CS3453", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS3454", type: "Theory", maxMarks: 20 },
    { code: "CS3455", type: "Lab+Theory", maxMarks: 20 },
    { code: "CS3456", type: "Theory", maxMarks: 20 },
    { code: "CS3457", type: "Theory", maxMarks: 20 },
    { code: "CS3458", type: "Lab", maxMarks: 20 },
    { code: "CS3459", type: "Lab", maxMarks: 20 }
  ],

  "MECHANICAL": [
    { code: "ME3491", type: "Theory", maxMarks: 20 },
    { code: "ME3451", type: "Theory", maxMarks: 20 },
    { code: "ME3492", type: "Theory", maxMarks: 20 },
    { code: "ME3493", type: "Theory", maxMarks: 20 },
    { code: "CE3491", type: "Theory", maxMarks: 20 },
    { code: "GE3451", type: "Theory", maxMarks: 20 },
    { code: "CE3481", type: "Lab", maxMarks: 20 },
    { code: "ME3461", type: "Lab", maxMarks: 20 }
  ]
          }
        }
      }
    }
  }
  
];

export const CATEGORY_CODES = ['CD', 'PCDP', 'SM', 'AC', 'RPA', 'SPL', 'OT'];
export const SYSTEM_HEADER_LABELS = ["email address", "name", "register no", "department", "total"];
