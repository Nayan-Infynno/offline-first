import Realm from "realm";

class Book extends Realm.Object<Book> {
  _id!: Realm.BSON.ObjectId;
  name!: string;

  static schema: Realm.ObjectSchema = {
    name: "Book",
    primaryKey: "_id",
    properties: {
      _id: "objectId",
      name: { type: "string", indexed: true },
    },
  };
}

export default Book;
