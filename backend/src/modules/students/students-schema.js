const { z } = require("zod");

// Path/id params arrive as strings; the DB casts them to INTEGER, so we only
// need to guarantee they are positive integers here (req.params is left as-is).
const idParam = z.coerce
    .number({ invalid_type_error: "id must be a number" })
    .int("id must be an integer")
    .positive("id must be a positive integer");

// Shared profile fields for create/update. Mirrors the frontend StudentSchema,
// with stricter typing on email, roll and dates.
const studentBody = z.object({
    name: z.string().min(1, "Name is required"),
    gender: z.string().min(1, "Gender is required"),
    email: z.string().min(1, "Email is required").email("Invalid email"),
    phone: z.string().min(1, "Phone is required"),
    dob: z.coerce.date({ invalid_type_error: "Invalid date of birth" }),
    class: z.string().min(1, "Class is required"),
    section: z.string().optional(),
    roll: z.coerce
        .number({ invalid_type_error: "Roll must be a number" })
        .int("Roll must be an integer"),
    admissionDate: z.coerce.date({ invalid_type_error: "Invalid admission date" }),
    currentAddress: z.string().min(1, "Current address is required"),
    permanentAddress: z.string().min(1, "Permanent address is required"),
    fatherName: z.string().min(1, "Father name is required"),
    fatherPhone: z.string().optional(),
    motherName: z.string().optional(),
    motherPhone: z.string().optional(),
    guardianName: z.string().min(1, "Guardian name is required"),
    guardianPhone: z.string().min(1, "Guardian phone is required"),
    relationOfGuardian: z.string().min(1, "Relation of guardian is required"),
    systemAccess: z.boolean().optional(),
});

const GetAllStudentsSchema = z.object({
    query: z.object({
        name: z.string().optional(),
        class: z.string().optional(),
        section: z.string().optional(),
        roll: z.string().optional(),
    }),
});

const GetStudentDetailSchema = z.object({
    params: z.object({ id: idParam }),
});

const AddStudentSchema = z.object({
    body: studentBody,
});

const UpdateStudentSchema = z.object({
    params: z.object({ id: idParam }),
    body: studentBody,
});

const DeleteStudentSchema = z.object({
    params: z.object({ id: idParam }),
});

const StudentStatusSchema = z.object({
    params: z.object({ id: idParam }),
    body: z.object({
        status: z.boolean({
            required_error: "Status is required",
            invalid_type_error: "Status must be a boolean",
        }),
    }),
});

module.exports = {
    GetAllStudentsSchema,
    GetStudentDetailSchema,
    AddStudentSchema,
    UpdateStudentSchema,
    DeleteStudentSchema,
    StudentStatusSchema,
};
