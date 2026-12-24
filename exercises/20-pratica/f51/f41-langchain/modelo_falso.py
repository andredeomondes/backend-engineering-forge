"""Um modelo que devolve as respostas escritas no teste. Não edite."""
from langchain_core.language_models.fake_chat_models import GenericFakeChatModel
from langchain_core.messages import AIMessage


class ModeloFalso(GenericFakeChatModel):
    def bind_tools(self, tools, **kwargs):
        return self


def pede(nome, args, id="c1"):
    return AIMessage(content="", tool_calls=[{"name": nome, "args": args, "id": id}])


def modelo(*respostas):
    return ModeloFalso(messages=iter([AIMessage(content=r) if isinstance(r, str) else r for r in respostas]))
