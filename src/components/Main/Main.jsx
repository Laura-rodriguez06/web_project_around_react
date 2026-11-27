import { useState } from "react";

import avatar from "../../images/Avatar.jpg";
import lapiz from "../../images/lapiz.svg";
import Card from "./components/Card/Card";

import Popup from "./components/Popup/Popup";
import NewCard from "./components/form/NewCard/NewCard";
import EditProfile from "./components/form/EditProfile/EditProfile";
import EditAvatar from "./components/form/EditAvatar/EditAvatar";

const cards = [
  {
    isLiked: false,
    _id: "5d1f0611d321eb4bdcd707dd",
    name: "Yosemite Valley",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
    owner: "5d1f0611d321eb4bdcd707dd",
    createdAt: "2019-07-05T08:10:57.741Z",
  },
  {
    isLiked: false,
    _id: "5d1f064ed321eb4bdcd707de",
    name: "Lake Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
    owner: "5d1f0611d321eb4bdcd707dd",
    createdAt: "2019-07-05T08:11:58.324Z",
  },
];

console.log(cards);

function Main() {
  const [popup, setPopup] = useState(null);

  function handleOpenPopup(popupData) {
    setPopup(popupData);
  }

  function handleClosePopup() {
    setPopup(null);
  }

  return (
    <main className="content">
      <section className="profile">
        <div className="profile__left">
          <div className="profile__avatar-container">
            <img
              src={avatar}
              className="profile__avatar"
              alt="Avatar de Laura"
            />

            <button
              className="profile__avatar-edit-button"
              type="button"
              onClick={() =>
                handleOpenPopup({
                  title: "Actualizar foto de perfil",
                  children: <EditAvatar />,
                })
              }
            >
              ✎
            </button>
          </div>

          <div className="profile__info">
            <div className="profile__name-row">
              <h2 className="profile__name">Laura rodriguez</h2>

              <button
                className="profile__edit-button"
                type="button"
                onClick={() =>
                  handleOpenPopup({
                    title: "Editar perfil",
                    children: <EditProfile />,
                  })
                }
              >
                <img src={lapiz} alt="Editar perfil" />
              </button>
            </div>

            <p className="profile__about">Explorador</p>
          </div>
        </div>

        <button
          className="profile__add-button"
          type="button"
          onClick={() =>
            handleOpenPopup({
              title: "Nuevo lugar",
              children: <NewCard />,
            })
          }
        >
          +
        </button>
      </section>

      <section className="cards">
        <ul className="cards__list">
          {cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              handleOpenPopup={handleOpenPopup}
            />
          ))}
        </ul>
      </section>

      {popup && (
        <Popup onClose={handleClosePopup} title={popup.title}>
          {popup.children}
        </Popup>
      )}
    </main>
  );
}

export default Main;
