export default function EditProfile() {
  return (
    <form className="popup__form" name="profile-form" noValidate>
      <input
        type="text"
        name="name"
        className="popup__input"
        placeholder="Nombre"
        minLength="2"
        maxLength="40"
        required
      />
      <span className="popup__error"></span>

      <input
        type="text"
        name="about"
        className="popup__input"
        placeholder="Acerca de mí"
        minLength="2"
        maxLength="200"
        required
      />
      <span className="popup__error"></span>

      <button type="submit" className="popup__submit">
        Guardar
      </button>
    </form>
  );
}
