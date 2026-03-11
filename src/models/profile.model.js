const supabase = require("../config/supabase.config")

const createProfile = async (payload) => {

  const { data, error } = await supabase
    .from("profiles")
    .insert([payload])
    .select()

  if (error) throw error

  return data
}

const getProfileById = async (id) => {

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single()

  if (error) throw error

  return data
}

const updateProfile = async (id, payload) => {

  const { data, error } = await supabase
    .from("profiles")
    .update(payload)
    .eq("id", id)
    .select()

  if (error) throw error

  return data
}

module.exports = {
  createProfile,
  getProfileById,
  updateProfile
}