import '../../pages/index.css';
import avatarImage from '../../images/avatar.jpg';
import { initialCards } from './cards.js';
import { createCard, likeCard, deleteCard } from './components/card.js';
import {
  openModalWindow,
  closeModalWindow,
  setCloseModalWindowEventListeners,
} from './components/modal.js';
import { enableValidation, clearValidation } from './components/validation.js';

const validationSettings = {
  formSelector: '.popup__form',
  inputSelector: '.popup__input',
  submitButtonSelector: '.popup__button',
  inactiveButtonClass: 'popup__button_disabled',
  inputErrorClass: 'popup__input_type_error',
  errorClass: 'popup__error_visible',
};

// DOM узлы
const placesList = document.querySelector('.places__list');

const profileTitle = document.querySelector('.profile__title');
const profileDescription = document.querySelector('.profile__description');
const profileAvatar = document.querySelector('.profile__image');
const profileEditButton = document.querySelector('.profile__edit-button');
const profileAddButton = document.querySelector('.profile__add-button');

const profileModal = document.querySelector('.popup_type_edit');
const profileForm = profileModal.querySelector('.popup__form');
const profileNameInput = profileForm.querySelector('.popup__input_type_name');
const profileDescriptionInput = profileForm.querySelector('.popup__input_type_description');

const cardModal = document.querySelector('.popup_type_new-card');
const cardForm = cardModal.querySelector('.popup__form');
const cardNameInput = cardForm.querySelector('.popup__input_type_card-name');
const cardLinkInput = cardForm.querySelector('.popup__input_type_url');

const avatarModal = document.querySelector('.popup_type_edit-avatar');
const avatarForm = avatarModal.querySelector('.popup__form');
const avatarInput = avatarForm.querySelector('.popup__input_type_avatar');

const imageModal = document.querySelector('.popup_type_image');
const imageElement = imageModal.querySelector('.popup__image');
const imageCaption = imageModal.querySelector('.popup__caption');

const setAvatar = (url) => {
  profileAvatar.style.backgroundImage = `url('${url}')`;
};

const handlePreviewPicture = ({ name, link }) => {
  imageElement.src = link;
  imageElement.alt = name;
  imageCaption.textContent = name;
  openModalWindow(imageModal);
};

const cardHandlers = {
  onPreviewPicture: handlePreviewPicture,
  onLikeCard: likeCard,
  onDeleteCard: deleteCard,
};

const handleProfileFormSubmit = (evt) => {
  evt.preventDefault();
  profileTitle.textContent = profileNameInput.value;
  profileDescription.textContent = profileDescriptionInput.value;
  closeModalWindow(profileModal);
};

const handleCardFormSubmit = (evt) => {
  evt.preventDefault();
  const cardElement = createCard(
    { name: cardNameInput.value, link: cardLinkInput.value },
    cardHandlers
  );
  placesList.prepend(cardElement);
  cardForm.reset();
  closeModalWindow(cardModal);
};

const handleAvatarFormSubmit = (evt) => {
  evt.preventDefault();
  setAvatar(avatarInput.value);
  avatarForm.reset();
  closeModalWindow(avatarModal);
};

profileEditButton.addEventListener('click', () => {
  profileNameInput.value = profileTitle.textContent;
  profileDescriptionInput.value = profileDescription.textContent;
  clearValidation(profileForm, validationSettings);
  openModalWindow(profileModal);
});

profileAddButton.addEventListener('click', () => {
  cardForm.reset();
  clearValidation(cardForm, validationSettings);
  openModalWindow(cardModal);
});

profileAvatar.addEventListener('click', () => {
  avatarForm.reset();
  clearValidation(avatarForm, validationSettings);
  openModalWindow(avatarModal);
});

profileForm.addEventListener('submit', handleProfileFormSubmit);
cardForm.addEventListener('submit', handleCardFormSubmit);
avatarForm.addEventListener('submit', handleAvatarFormSubmit);

setAvatar(avatarImage);

initialCards.forEach((data) => {
  placesList.append(createCard(data, cardHandlers));
});

[profileModal, cardModal, avatarModal, imageModal].forEach(setCloseModalWindowEventListeners);

enableValidation(validationSettings);
