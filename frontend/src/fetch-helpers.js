// Fetches all journal entries from GET /api/entries.
// Returns { data, error }.

export const fetchEntries = async () => {
  try {
    const response = await fetch("/api/entries");

    if (!response.ok) {
      throw new Error("Failed to fetch entries");
    }

    const data = await response.json();

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

// Creates a new entry via POST /api/entries.
// entryData: { title, date, mood, content }

export const createEntry = async (entryData) => {
  try {
    const response = await fetch("/api/entries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(entryData),
    });

    if (!response.ok) {
      throw new Error("Failed to create entry");
    }

    const data = await response.json();

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

// Deletes an entry via DELETE /api/entries/:id.

export const deleteEntry = async (id) => {
  try {
    const response = await fetch(`/api/entries/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete entry");
    }

    const data = await response.json();

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};
