import { BlackListModel } from "../models/black-list";

type AddTokenArgs = {
  token: string;
  ownedBy: string;
};

export const addToken = async (args: AddTokenArgs) => {
  return await BlackListModel.create({
    token: args.token,
    ownedBy: args.ownedBy,
  });
};

export const getToken = async (token: string) => {
  return await BlackListModel.findOne({ token });
};
