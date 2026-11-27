export default function EditAvatar() {
  return (
    <form className="popup__form" name="avatar-form" noValidate>
      <input
        type="url"
        name="avatar"
        className="popup__input"
        placeholder="Enlace a la foto de perfil"
        required
      />
      <span className="popup__error"></span>
      <button type="submit" className="popup__submit">
        Guardar
      </button>
    </form>
  );
}
