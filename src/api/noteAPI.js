import axios from "axios";

const API_URL = "http://localhost:3333/notes";

export class NoteAPI {
  // Get all notes
  static async getAllNotes() {
    //const reponse= await axios.get(API_URL);
    return (await axios.get(`${API_URL}`)).data;
  }

  // Get a single note by ID
  static async getNoteById(id) {
    return (await axios.get(`${API_URL}/${id}`)).data;
  }

  // Create a new note
  static async createNote(note) {
    return (await axios.post(`${API_URL}`, note)).data;
  }

  // Update an existing note by ID
  static async updateNote(note) {
    return (await axios.patch(`${API_URL}/${note.id}`, note)).data;
  }

  // Delete a note by ID
  static async deleteNoteById(id) {
    return (await axios.delete(`${API_URL}/${id}`)).data;
  }

  // Search notes by title or content
}
