CREATE TABLE "users"
(
  "id"         text NOT NULL PRIMARY KEY, -- Discord User ID
  "username"   text NOT NULL,             -- Discord Name
  "email"      text NOT NULL,             -- Email
  "created_at" INTEGER DEFAULT ("unixepoch"())
);

CREATE TABLE "decks"
(
  "id"       text NOT NULL PRIMARY KEY,
  "owner_id" text NOT NULL REFERENCES "users" ("id"),
  "name"     text NOT NULL
);

CREATE TABLE "decklists"
(
  "deck_id"   text    NOT NULL REFERENCES "decks" ("id"),       -- Internal Deck ID
  "card_id"   text    NOT NULL REFERENCES "known_cards" ("id"), -- id in known_cards, either scryfall a local uuid for custom cards
  "quantity"  INTEGER NOT NULL DEFAULT 1,                       -- Number of copies of this card in the deck
  "sideboard" boolean NOT NULL DEFAULT FALSE                    -- Whether this card is in the sideboard
);

CREATE TABLE "known_cards"
(
  "id"           text    NOT NULL PRIMARY KEY,            -- either scryfall a local uuid for custom cards
  "image_url"    text    NOT NULL,                        -- url to either locally cached image or scryfall image
  "last_updated" INTEGER NOT NULL DEFAULT ("unixepoch"()) -- last time we checked for updates/updated this card
);

CREATE TRIGGER "update_known_cards_timestamp"
  AFTER UPDATE
  ON "known_cards"
  FOR EACH ROW
BEGIN
  UPDATE "known_cards"
  SET "last_updated" = ("unixepoch"())
  WHERE "id" = "OLD"."id";
END;
