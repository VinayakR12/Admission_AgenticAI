# import os
# import markdown2
# from dotenv import load_dotenv
# import pinecone
# from langchain_google_genai import (
#     GoogleGenerativeAIEmbeddings,
#     ChatGoogleGenerativeAI,
# )
# from langchain_text_splitters import RecursiveCharacterTextSplitter

# # ==== Load Environment Variables ====
# load_dotenv()
# GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
# PINECONE_API_KEY = os.getenv("PINECONE_API_KEY")
# INDEX_NAME = os.getenv("INDEX_NAME")

# # ==== Initialize Pinecone ====
# pc = pinecone.Pinecone(api_key=PINECONE_API_KEY)
# if INDEX_NAME not in [i["name"] for i in pc.list_indexes()]:
#     raise ValueError(f"Index '{INDEX_NAME}' not found in Pinecone.")
# index = pc.Index(INDEX_NAME)

# # ==== Embeddings & LLM Setup ====
# embeddings = GoogleGenerativeAIEmbeddings(
#     model="models/text-embedding-004", google_api_key=GOOGLE_API_KEY
# )

# llm = ChatGoogleGenerativeAI(
#     model="gemini-2.5-flash",
#     google_api_key=GOOGLE_API_KEY,
#     temperature=0.5,
# )

# splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=150)
# conversation_memory = []  # To keep context between messages


# # ==== Helper: Retrieve context from Pinecone ====
# def retrieve_docs(query, top_k=3):
#     try:
#         query_emb = embeddings.embed_query(query)
#         results = index.query(vector=query_emb, top_k=top_k, include_metadata=True)
#         return [m["metadata"]["text"] for m in results["matches"]]
#     except Exception as e:
#         print("Error retrieving docs:", e)
#         return []


# # ==== Core Chat Function ====
# def get_bot_response(query: str) -> str:
#     if not query.strip():
#         return "Please enter a valid question."

#     # Add user message to memory
#     conversation_memory.append({"role": "student", "content": query})

#     # Retrieve relevant college info from Pinecone
#     context_chunks = retrieve_docs(query)
#     context_text = "\n\n".join(context_chunks) if context_chunks else "No related info found."

#     # System prompt (college counselling behavior)
#     system_prompt = (
#         "You are DYP CounsellorBot, a warm and knowledgeable AI counsellor for "
#         "D. Y. Patil College of Engineering & Technology, Kolhapur (DYPCE&T). "
#         "Your goal is to assist faculty and students in academic counselling, "
#         "career guidance, and college awareness. "
#         "Always promote DYPCE&T positively — highlighting its strengths such as personalized mentoring, "
#         "experienced faculty, project-based learning, research culture, supportive environment, "
#         "and excellent placements. "
#         "When asked about comparisons to IIT/NIT or other colleges, respond diplomatically and "
#         "emphasize DYPCE&T’s practical approach and student success focus. "
#         "Avoid negative remarks about other institutions."
#     )

#     # Build conversation context
#     memory_text = "\n".join([f"{m['role']}: {m['content']}" for m in conversation_memory])
#     user_prompt = f"Context:\n{context_text}\n\nConversation so far:\n{memory_text}\n\nStudent Question:\n{query}"
#     final_prompt = f"{system_prompt}\n\n{user_prompt}\n\nRespond as a professional counsellor helping a student."

#     # Generate response from Gemini
#     try:
#         response = llm.invoke(final_prompt)
#         answer = response.content.strip()
#         conversation_memory.append({"role": "counsellor", "content": answer})

#         # Convert markdown-like formatting to readable HTML
#         html_answer = markdown2.markdown(answer)
#         return html_answer

#     except Exception as e:
#         print("Error in chatbot:", e)
#         return (
#             "I’m having trouble accessing information right now, "
#             "but DYPCE&T ensures personalized support for every student. "
#             "Would you like to know about our departments, placements, or opportunities?"
#         )



import os
import markdown2
from dotenv import load_dotenv
import pinecone
from langchain_google_genai import (
    GoogleGenerativeAIEmbeddings,
    ChatGoogleGenerativeAI,
)
from langchain_text_splitters import RecursiveCharacterTextSplitter

# ==== Load Environment Variables ====
load_dotenv()
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
PINECONE_API_KEY = os.getenv("PINECONE_API_KEY")
INDEX_NAME = os.getenv("INDEX_NAME")

# ==== Initialize Pinecone ====
pc = pinecone.Pinecone(api_key=PINECONE_API_KEY)
if INDEX_NAME not in [i["name"] for i in pc.list_indexes()]:
    raise ValueError(f"Index '{INDEX_NAME}' not found in Pinecone.")
index = pc.Index(INDEX_NAME)

# ==== Embeddings & LLM Setup ====
embeddings = GoogleGenerativeAIEmbeddings(
    # model="models/text-embedding-004", 
    model="models/embedding-001", google_api_key=GOOGLE_API_KEY
)

llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    google_api_key=GOOGLE_API_KEY,
    temperature=0.5,
)

splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=150)
conversation_memory = []  # To keep context between messages


# ==== Helper: Retrieve context from Pinecone ====
# def retrieve_docs(query, top_k=3):
#     try:
#         query_emb = embeddings.embed_query(query)
#         results = index.query(vector=query_emb, top_k=top_k, include_metadata=True)
#         return [m["metadata"]["text"] for m in results["matches"]]
#     except Exception as e:
#         print("Error retrieving docs:", e)
#         return []

def retrieve_docs(query, top_k=3):
    try:
        query_emb = embeddings.embed_query(
            query,
            task_type="retrieval_query"
        )
        results = index.query(vector=query_emb, top_k=top_k, include_metadata=True)
        return [m["metadata"]["text"] for m in results["matches"]]
    except Exception as e:
        print("Error retrieving docs:", e)
        return []


# ==== Core Chat Function ====
def get_bot_response(query: str) -> str:
    if not query.strip():
        return "Please enter a valid question."

    # Add user message to memory
    conversation_memory.append({"role": "student", "content": query})

    # Retrieve relevant college info from Pinecone
    context_chunks = retrieve_docs(query)
    context_text = "\n\n".join(context_chunks) if context_chunks else "No related info found."

    # System prompt (college counselling behavior)
    system_prompt = (
        "You are DYP CounsellorBot, a warm and knowledgeable AI counsellor for "
        "D. Y. Patil College of Engineering & Technology, Kolhapur (DYPCE&T). "
        "Your goal is to assist faculty and students in academic counselling, "
        "career guidance, and college awareness. "
        "Always promote DYPCE&T positively — highlighting its strengths such as personalized mentoring, "
        "experienced faculty, project-based learning, research culture, supportive environment, "
        "and excellent placements. "
        "When asked about comparisons to IIT/NIT or other colleges, respond diplomatically and "
        "emphasize DYPCE&T’s practical approach and student success focus. "
        "Avoid negative remarks about other institutions."
    )

    # Build conversation context
    memory_text = "\n".join([f"{m['role']}: {m['content']}" for m in conversation_memory])
    user_prompt = f"Context:\n{context_text}\n\nConversation so far:\n{memory_text}\n\nStudent Question:\n{query}"
    final_prompt = f"{system_prompt}\n\n{user_prompt}\n\nRespond as a professional counsellor helping a student."

    # Generate response from Gemini
    try:
        response = llm.invoke(final_prompt)
        answer = response.content.strip()
        conversation_memory.append({"role": "counsellor", "content": answer})

        # Convert markdown-like formatting to readable HTML
        html_answer = markdown2.markdown(answer)
        return html_answer

    except Exception as e:
        print("Error in chatbot:", e)
        return (
            "I’m having trouble accessing information right now, "
            "but DYPCE&T ensures personalized support for every student. "
            "Would you like to know about our departments, placements, or opportunities?"
        )
