const cardTemplate = document.querySelector('#card-template').content;

export const likeCard = (likeButton) => {
  likeButton.classList.toggle('card__like-button_is-active');
};

export const deleteCard = (cardElement) => {
  cardElement.remove();
};

const getTemplate = () => {
  return cardTemplate.querySelector('.card').cloneNode(true);
};

export const createCard = (data, { onPreviewPicture, onLikeCard, onDeleteCard }) => {
  const cardElement = getTemplate();
  const likeButton = cardElement.querySelector('.card__like-button');
  const deleteButton = cardElement.querySelector('.card__delete-button');
  const cardImage = cardElement.querySelector('.card__image');

  cardImage.src = data.link;
  cardImage.alt = data.name;
  cardElement.querySelector('.card__title').textContent = data.name;

  likeButton.addEventListener('click', () => onLikeCard(likeButton));
  deleteButton.addEventListener('click', () => onDeleteCard(cardElement));
  cardImage.addEventListener('click', () => onPreviewPicture({ name: data.name, link: data.link }));

  return cardElement;
};
