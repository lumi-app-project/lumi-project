import { atom } from 'jotai';

// ログイン中のユーザーがゲスト（匿名サインイン）かどうか
// (protected)/layout.tsx でサーバー側の判定結果を JotaiHydrator から入れる
export const isGuestAtom = atom<boolean>(false);
