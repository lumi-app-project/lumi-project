type role = 'user' | 'lumi' | 'unknown';

//ドメイン基本単位
// export type Message = {
//   id: string;
//   petId: string;
//   role: role;
//   content: string;
//   createdAt: string;
// }

export type Message = {
  id: string;
  sessionId: string;
  role: role;
  content: string;
  created_at: string;
};

export type Session = {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
};

// 相談タイトルの最大文字数（サーバーの検証と編集フォームで共有）
export const SESSION_TITLE_MAX_LENGTH = 30;

// ゲスト（匿名ユーザー）が Lumi に送れるメッセージの上限（Gemini API の濫用対策）
export const GUEST_MESSAGE_LIMIT = 10;

// ゲストが上限に達したときに service が投げるエラーの識別子（route で 429 に変換する）
export const GUEST_LIMIT_ERROR = 'GUEST_LIMIT';

export type ChatRoom = Session & {
  messages: Message[];
};

export type InputChatRoom = Partial<ChatRoom>;

// export type ConsultationHistory = {
//   id: string;
//   petId: string;
//   chatRoom: Session[];
//   createdAt: string;
//   updatedAt: string;
// }
