import { supabase } from "../config/supabase.js";
import crypto from "crypto";

const hashPassword = (password) =>
  crypto.createHash("sha256").update(password).digest("hex");

/* CREATE USER */
export const createUser = async (req, res) => {
  try {
    const { name, email, password, age, role } = req.body;

    const hashedPassword = hashPassword(password);

    const { error } = await supabase.from("users").insert([
      { name, email, password: hashedPassword, age, role }
    ]);

    if (error) {
      return res.status(409).json({ error: "Email already exists" });
    }

    res.status(201).json({ message: "User created successfully" });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
};

/* GET ALL USERS */
export const getUsers = async (req, res) => {
  const { data, error } = await supabase
    .from("users")
    .select("id, name, email, age, role, created_at");

  if (error) return res.status(500).json({ error: "Failed to fetch users" });

  res.json(data);
};

/* GET USER BY ID */
export const getUserById = async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", id)
    .single();

  if (!data || error) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(data);
};

/* UPDATE USER */
export const updateUser = async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("users")
    .update(req.body)
    .eq("id", id);

  if (error) return res.status(400).json({ error: "Update failed" });

  res.json({ message: "User updated successfully" });
};

/* DELETE USER */
export const deleteUser = async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase.from("users").delete().eq("id", id);

  if (error) return res.status(404).json({ error: "User not found" });

  res.json({ message: "User deleted successfully" });
};
