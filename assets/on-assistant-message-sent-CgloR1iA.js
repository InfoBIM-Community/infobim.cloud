const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/candidates_prepared-Ds2uQENy.js","assets/intent-ports-C9C8NdQs.js","assets/config-DM1ZVwd1.js","assets/browser-tmivFPXG.js","assets/container-format-C_cBZXN-.js","assets/intent-matcher-BOdONhUz.js","assets/preload-helper-BZ1Pz5am.js","assets/command-DY-iWDQX.js","assets/event-bus-CCxnOj4M.js","assets/i18n-CJwmA4dN.js","assets/runtime-BcQCVscU.js","assets/command-rewriter-41px6GwS.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-DnFMwBHz.js","assets/person-headers-DxC96_js.js","assets/access-token-xtx0hssz.js","assets/python-sync-CeToe3ai.js","assets/container-file-repository-C5XST_oQ.js","assets/storage-root-DVE2y5HH.js","assets/storage-Dj2142No.js","assets/candidates_scored-C4P-uQH0.js","assets/command_executed-Cg4s4OOV.js","assets/command-request-B0C48rLQ.js","assets/command_help_shown-BJtEdXnN.js","assets/command-message-DExfW4XW.js","assets/command-line-ix-E7TQd.js","assets/command_identified-DOQQdDN1.js","assets/commands_resolved-DXuYx7wR.js","assets/entity-names-D2Hy1sRa.js","assets/score-decision-DmeyNiDa.js","assets/intent_executed-CV3dk-xq.js","assets/intent_unmatched-rKEtsiPG.js","assets/message_received-B73N7wEv.js","assets/port-BCYNZ152.js","assets/options_candidates_prepared-BDppd6vg.js","assets/container-word-Csw6ULCh.js","assets/phrase-ports-U9IIstas.js","assets/container-repository-Cg9Ob9hD.js","assets/active-panel-DF1rF7UB.js","assets/entity-repository-DA4aFQYq.js","assets/comment-format-Dc1aUBK4.js","assets/options-ports-CjYLRMjl.js","assets/options_candidates_scored-CkR-48Hi.js","assets/options_parameters_resolved-8N8za3ef.js","assets/intent-parameters-BvOWw5fX.js","assets/options_received-B1X1wTiW.js","assets/port-BiEooBv6.js","assets/options_shown-gEI5OqUF.js","assets/options_unmatched-DtR-thvt.js","assets/phrase_candidates_prepared-HVSuPnZz.js","assets/phrase_candidates_scored-BWPWIM6-.js","assets/phrase_executed-C7nyxZmk.js","assets/phrase_parameters_resolved-B5w1A0X9.js","assets/phrase_received-BNkU4FrH.js","assets/port-DzLoU54J.js","assets/phrase_suggestions_shown-CtxPoaHp.js","assets/phrase_unmatched-DE0vCkCd.js","assets/prompt_received-BgfTWtZa.js","assets/port-iHFeMABW.js","assets/suggestions_shown-C3SuuYZ2.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{t}from"./event-bus-CCxnOj4M.js";import{r as n}from"./i18n-CJwmA4dN.js";import{n as r,r as i,t as a}from"./state-transition-handler-CFF83UWi.js";import{n as o}from"./statechart-converter-BNudmnYF.js";import{t as s}from"./process-state-f_-tHYso.js";import{r as c}from"./command-message-DExfW4XW.js";import{t as l}from"./port-BCYNZ152.js";var u=`statechart:
  name: StandardAssistantCommandTurn
  label:
    en: "Assistant Command Turn"
    pt-br: "Turno de Comando do Assistente"
  description:
    en: "Receive a command the person wrote to the assistant, run it, and keep its help when it fails."
    pt-br: "Recebe um comando que a pessoa escreveu ao assistente, executa-o, e guarda a ajuda quando falha."

  root state:
    name: standard_assistant_command_turn
    initial: undefined

    states:
      - name: undefined
        label:
          en: "Undefined"
          pt-br: "Indefinido"
        description:
          en: "Initial state before the message is received."
          pt-br: "Estado inicial antes de a mensagem ser recebida."
        transitions:
          - target: message_received
            guard: handler.can_transit_to(to_state = AssistantCommandTurnProcessStatePort.MESSAGE_RECEIVED)
            action: handler.perform_state_transition(to_state = AssistantCommandTurnProcessStatePort.MESSAGE_RECEIVED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantCommandTurnProcessStatePort.UNDEFINED, to_state = AssistantCommandTurnProcessStatePort.MESSAGE_RECEIVED)

      - name: message_received
        label:
          en: "Message Received"
          pt-br: "Mensagem Recebida"
        description:
          en: "The message has text, and the language of the person is known."
          pt-br: "A mensagem tem texto, e o idioma da pessoa é conhecido."
        transitions:
          - target: command_identified
            guard: handler.can_transit_to(to_state = AssistantCommandTurnProcessStatePort.COMMAND_IDENTIFIED)
            action: handler.perform_state_transition(to_state = AssistantCommandTurnProcessStatePort.COMMAND_IDENTIFIED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantCommandTurnProcessStatePort.MESSAGE_RECEIVED, to_state = AssistantCommandTurnProcessStatePort.COMMAND_IDENTIFIED)

      - name: command_identified
        label:
          en: "Command Identified"
          pt-br: "Comando Identificado"
        description:
          en: "The message is a command of a program the runtime runs."
          pt-br: "A mensagem é um comando de um programa que o runtime executa."
        transitions:
          - target: command_executed
            guard: handler.can_transit_to(to_state = AssistantCommandTurnProcessStatePort.COMMAND_EXECUTED)
            action: handler.perform_state_transition(to_state = AssistantCommandTurnProcessStatePort.COMMAND_EXECUTED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantCommandTurnProcessStatePort.COMMAND_IDENTIFIED, to_state = AssistantCommandTurnProcessStatePort.COMMAND_EXECUTED)

      - name: command_executed
        label:
          en: "Command Executed"
          pt-br: "Comando Executado"
        description:
          en: "The command ran and its answer was recorded, without being shown yet."
          pt-br: "O comando rodou e a resposta foi registrada, ainda sem ser mostrada."
        transitions:
          - target: command_finished_successfully
            guard: handler.can_transit_to(to_state = AssistantCommandTurnProcessStatePort.COMMAND_FINISHED_SUCCESSFULLY)
            action: handler.perform_state_transition(to_state = AssistantCommandTurnProcessStatePort.COMMAND_FINISHED_SUCCESSFULLY)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantCommandTurnProcessStatePort.COMMAND_EXECUTED, to_state = AssistantCommandTurnProcessStatePort.COMMAND_FINISHED_SUCCESSFULLY)
          - target: command_help_shown
            guard: handler.can_transit_to(to_state = AssistantCommandTurnProcessStatePort.COMMAND_HELP_SHOWN)
            action: handler.perform_state_transition(to_state = AssistantCommandTurnProcessStatePort.COMMAND_HELP_SHOWN)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantCommandTurnProcessStatePort.COMMAND_EXECUTED, to_state = AssistantCommandTurnProcessStatePort.COMMAND_HELP_SHOWN)

      - name: command_finished_successfully
        label:
          en: "Command Finished Successfully"
          pt-br: "Comando Concluído com Sucesso"
        description:
          en: "The recorded result says the command worked."
          pt-br: "O resultado registrado diz que o comando funcionou."
        type: final

      - name: command_help_shown
        label:
          en: "Command Help Shown"
          pt-br: "Ajuda do Comando Mostrada"
        description:
          en: "The command did not work, and its own help is what the turn leaves to show."
          pt-br: "O comando não funcionou, e a ajuda dele é o que o turno deixa para mostrar."
        type: final
`,d=class e extends s{static UNDEFINED=new e(`__undefined__`);static MESSAGE_RECEIVED=new e(`__message_received__`);static COMMAND_IDENTIFIED=new e(`__command_identified__`);static COMMAND_EXECUTED=new e(`__command_executed__`);static COMMAND_FINISHED_SUCCESSFULLY=new e(`__command_finished_successfully__`);static COMMAND_HELP_SHOWN=new e(`__command_help_shown__`);static getState(t){return s.named([e.UNDEFINED,e.MESSAGE_RECEIVED,e.COMMAND_IDENTIFIED,e.COMMAND_EXECUTED,e.COMMAND_FINISHED_SUCCESSFULLY,e.COMMAND_HELP_SHOWN],t)}},f=Object.assign({"../../capability/transformation/candidates_prepared.ts":()=>e(()=>import(`./candidates_prepared-Ds2uQENy.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/candidates_scored.ts":()=>e(()=>import(`./candidates_scored-C4P-uQH0.js`),__vite__mapDeps([20,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/command_executed.ts":()=>e(()=>import(`./command_executed-Cg4s4OOV.js`),__vite__mapDeps([21,22,8])),"../../capability/transformation/command_finished_successfully.ts":()=>e(()=>import(`./command_finished_successfully-DJpm5ghY.js`),[]),"../../capability/transformation/command_help_shown.ts":()=>e(()=>import(`./command_help_shown-BJtEdXnN.js`),__vite__mapDeps([23,22,8,24,11,12,2,3,13,14,9,15,16,17,25])),"../../capability/transformation/command_identified.ts":()=>e(()=>import(`./command_identified-DOQQdDN1.js`),__vite__mapDeps([26,25,24,11,12,2,3,13,8,14,9,15,16,17])),"../../capability/transformation/commands_resolved.ts":()=>e(()=>import(`./commands_resolved-DXuYx7wR.js`),__vite__mapDeps([27,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,28,22,29])),"../../capability/transformation/intent_executed.ts":()=>e(()=>import(`./intent_executed-CV3dk-xq.js`),__vite__mapDeps([30,8])),"../../capability/transformation/intent_unmatched.ts":()=>e(()=>import(`./intent_unmatched-rKEtsiPG.js`),__vite__mapDeps([31,8])),"../../capability/transformation/message_received.ts":()=>e(()=>import(`./message_received-B73N7wEv.js`),__vite__mapDeps([32,33])),"../../capability/transformation/options_candidates_prepared.ts":()=>e(()=>import(`./options_candidates_prepared-BDppd6vg.js`),__vite__mapDeps([34,35,9,8,2,3,36,6,37,38,16,39,22,11,12,13,14,15,17,7,10,25,28,40,41,1,4,5,18,19])),"../../capability/transformation/options_candidates_scored.ts":()=>e(()=>import(`./options_candidates_scored-CkR-48Hi.js`),__vite__mapDeps([42,28,22,8,41,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,36,37,38,39,25,40])),"../../capability/transformation/options_parameters_resolved.ts":()=>e(()=>import(`./options_parameters_resolved-8N8za3ef.js`),__vite__mapDeps([43,28,22,8,41,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,36,37,38,39,25,40,44])),"../../capability/transformation/options_received.ts":()=>e(()=>import(`./options_received-B1X1wTiW.js`),__vite__mapDeps([45,46])),"../../capability/transformation/options_shown.ts":()=>e(()=>import(`./options_shown-gEI5OqUF.js`),__vite__mapDeps([47,8,9,2,3])),"../../capability/transformation/options_unmatched.ts":()=>e(()=>import(`./options_unmatched-DtR-thvt.js`),__vite__mapDeps([48,8])),"../../capability/transformation/phrase_candidates_prepared.ts":()=>e(()=>import(`./phrase_candidates_prepared-HVSuPnZz.js`),__vite__mapDeps([49,35,9,8,2,3,36,6,37,38,16,39,22,11,12,13,14,15,17,7,10,25,28,40])),"../../capability/transformation/phrase_candidates_scored.ts":()=>e(()=>import(`./phrase_candidates_scored-BWPWIM6-.js`),__vite__mapDeps([50,28,22,8,36,6,9,2,3,37,38,16,39,11,12,13,14,15,17,7,10,25,40])),"../../capability/transformation/phrase_executed.ts":()=>e(()=>import(`./phrase_executed-C7nyxZmk.js`),__vite__mapDeps([51,8])),"../../capability/transformation/phrase_parameters_resolved.ts":()=>e(()=>import(`./phrase_parameters_resolved-B5w1A0X9.js`),__vite__mapDeps([52,29,36,6,9,8,2,3,37,38,16,39,22,11,12,13,14,15,17,7,10,25,28,40,44])),"../../capability/transformation/phrase_received.ts":()=>e(()=>import(`./phrase_received-BNkU4FrH.js`),__vite__mapDeps([53,54])),"../../capability/transformation/phrase_suggestions_shown.ts":()=>e(()=>import(`./phrase_suggestions_shown-CtxPoaHp.js`),__vite__mapDeps([55,8,9,2,3])),"../../capability/transformation/phrase_unmatched.ts":()=>e(()=>import(`./phrase_unmatched-DE0vCkCd.js`),__vite__mapDeps([56,8])),"../../capability/transformation/prompt_received.ts":()=>e(()=>import(`./prompt_received-BgfTWtZa.js`),__vite__mapDeps([57,58])),"../../capability/transformation/suggestions_shown.ts":()=>e(()=>import(`./suggestions_shown-C3SuuYZ2.js`),__vite__mapDeps([59,8,9,2,3]))}),p=e=>e.etl.read(g.NAME,e.requestId,d.MESSAGE_RECEIVED.name)?.result,m=e=>e.etl.read(g.NAME,e.requestId,d.COMMAND_EXECUTED.name)?.result,h=class extends i{},g=class e extends a{static NAME=`assistant_command_turn`;static CAPABILITY_ID_PREFIX=`org.ontobdc.assistant.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`AssistantCommandTurnProcessStatePort`;canTransitTo(e){if(e===d.COMMAND_FINISHED_SUCCESSFULLY||e===d.COMMAND_HELP_SHOWN){let t=m(this.context);if(!t)throw Error(`The command finished without leaving a result.`);return t.success===!0==(e===d.COMMAND_FINISHED_SUCCESSFULLY)&&this.currentState!==e}return super.canTransitTo(e)}constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:o(u),states:d,capabilities:f,evaluator:h},t.parameters,t.requestId,t.etl)}execute(){if(!this.context.requestId.trim())throw Error(`The command turn of the assistant has no requestId.`);let n=this.context.requestId;return t.publish(`presentation.assistant.thinking.started`,e.NAME,{id:n}),this.run(()=>{let t=p(this.context);if(!t)throw Error(`The command turn of the assistant ended without the message.`);if(this.currentState===d.COMMAND_FINISHED_SUCCESSFULLY){let e=m(this.context);if(!e)throw Error(`The command turn of the assistant ended without the answer of the command.`);return{...t,command:t.message,result:e,failed:!1}}if(this.currentState===d.COMMAND_HELP_SHOWN){let n=this.context.etl.read(e.NAME,this.context.requestId,d.COMMAND_HELP_SHOWN.name)?.result;if(!n)throw Error(`The command turn of the assistant ended without the help of the command.`);return{...t,command:n.command,result:n.result,failed:!0,help:n.help}}throw Error(`The command turn of the assistant ended without a final state.`)}).finally(()=>{t.publish(`presentation.assistant.thinking.finished`,e.NAME,{id:n})})}},_=`presentation.assistant.message.sent`,v=`assistant_on_message_sent`,y=class{static METADATA={id:`assistant_on_message_sent`,logical_component:`assistant`,description:`Starts a command turn when the person wrote a command, and otherwise says the message is natural language.`,arguments:[{listen:[_],valued:!0,parameter:`text`,description:`What the person wrote.`,type:`str`}]};message;constructor(e){this.message=e.payload}async run(){if(!this.message?.text)throw Error(`The message to the assistant carries no text.`);let e=this.message.text,i=n();if(!i)throw Error(`The turn has no language.`);if(!c(e)){t.publish(`presentation.assistant.message.natural_language`,v,{text:e,language:i});return}let a=await new g({requestId:crypto.randomUUID(),etl:new r,parameters:{[l.MESSAGE_KEY]:e,[l.LANGUAGE_KEY]:i}}).execute();t.publish(`presentation.assistant.command.shown`,v,{command:a.command,result:a.result,failed:a.failed,...a.help?{help:a.help}:{}})}};export{y as OnAssistantMessageSent};