import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const userSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    surname: z.string().min(1, "Surname is required"),
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(20, "Too long"),
    email: z.string().email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain an uppercase letter")
      .regex(/[a-z]/, "Must contain a lowercase letter")
      .regex(/[0-9]/, "Must contain a number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    phoneNumber: z
      .string()
      .regex(/^[+]?[\d\s\-().]{7,20}$/, "Invalid phone number"),
    zipCode: z.string().regex(/^[0-9]{3,10}$/, "Invalid ZIP code"),
    address: z.string().min(5, "Address is too short"),
    gender: z.enum(["male", "female", "other"]),
    birthdayDate: z
      .string()
      .refine((val) => new Date(val) < new Date(), "Invalid birthday date"),
    job: z.string().min(2, "Job is required"),})
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",});

export default function UserForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(userSchema),
    mode: "onBlur",});

  const onSubmit = (data) => {
    console.log("Valid data:", data);
    const formData = new FormData();
    for (const [key, value] of Object.entries(data)) {
      formData.append(key, value);
    }};
  return (

<div className="max-w-md mx-auto mt-8 p-6 bg-white shadow-md rounded-2xl">
      <h2 className="text-2xl font-bold mb-4 text-center">
        User Registration Form
      </h2>
      
<form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
    <Input label="Name" register={register("name")} error={errors.name} />
    <Input label="Surname"register={register("surname")}error={errors.surname} />
    <Input label="Username" register={register("username")}error={errors.username}/>
    <Input type="email" label="Email" register={register("email")}error={errors.email}/>
    <Input type="password"label="Password"register={register("password")}error={errors.password}/>
    <Input type="password"label="Confirm Password"register={register("confirmPassword")}error={errors.confirmPassword}/>
    <Input label="Phone Number"register={register("phoneNumber")}error={errors.phoneNumber}/>
    <Input label="ZIP Code" register={register("zipCode")}error={errors.zipCode}/>
    <Input label="Address"register={register("address")}error={errors.address}/>
    
    <div>
        <select {...register("gender")} className="border p-2 w-full rounded">
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
        </select>
          {errors.gender && (<p className="text-red-500 text-sm">{errors.gender.message}</p>)}
    </div>     
        <Input type="date" label="Birthday Date" register={register("birthdayDate")}error={errors.birthdayDate}/>
        <Input label="Job" register={register("job")} error={errors.job} />

        <button type="submit" className="bg-blue-600 text-white p-2 rounded w-full mt-4 hover:bg-blue-700">
          Submit
        </button>
</form>
    </div>);}
function Input({ label, type = "text", register, error }) {
  return (
    <div>
      <input type={type}{...register}placeholder={label}className="border p-2 w-full rounded"/>
      {error && <p className="text-red-500 text-sm">{error.message}</p>}
    </div>
  );
}
